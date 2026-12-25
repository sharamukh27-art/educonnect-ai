// n8n Code node "Prepare lead" (Run Once for All Items).
// Checks the AI's answer and falls back to safe values, so a lead is never lost to a bad reply.
const lead = $('Webhook').first().json.body;
const ai = $input.first().json.output ?? {};

const oneOf = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const summary = text(ai.summary, 400);
const aiWorked = summary !== '';

return [{
  json: {
    lead_id: lead.lead_id,
    submitted_at: lead.submitted_at,
    student_name: lead.student_name,
    submitted_by: lead.submitted_by === 'student_18_plus' ? 'Student (18+)' : 'Parent or guardian',
    phone: lead.phone,
    email: lead.email || 'Not given',
    grade: lead.grade,
    subject: lead.subject,
    message: lead.message || 'No message',
    category: oneOf(ai.category, ['admission', 'course_information', 'fee_information', 'other'], 'unclassified'),
    priority: oneOf(ai.priority, ['high', 'medium', 'low'], 'medium'),
    summary: aiWorked ? summary : 'AI summary unavailable. Read the message below.',
    follow_up: aiWorked && ai.requires_human_followup === false
      ? 'Routine enquiry. Review, then reply.'
      : 'Needs a staff member to read and call back.',
  },
}];
