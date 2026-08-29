/**
 * EventFlow Input Validation & Security Sanitization Engine
 * Protects application from Cross-Site Scripting (XSS), injection, and invalid state.
 */

// Basic HTML entity sanitization map
const ENTITY_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
};

/**
 * Strips dangerous HTML tags and escapes malicious characters to prevent XSS.
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  
  // Strip control characters and dangerous protocols
  let cleaned = input.trim();
  
  // Remove explicit script and iframe tags completely
  cleaned = cleaned.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  cleaned = cleaned.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
  cleaned = cleaned.replace(/javascript:/gi, '');
  cleaned = cleaned.replace(/data:text\/html/gi, '');
  cleaned = cleaned.replace(/on\w+\s*=/gi, '');

  // Escape special HTML chars
  return cleaned.replace(/[&<>"'/]/g, (s) => ENTITY_MAP[s] || s);
}

/**
 * Validates email addresses using RFC-5322 compatible pattern.
 */
export function validateEmail(email: string): { isValid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Email address is required.' };
  }
  if (trimmed.length > 254) {
    return { isValid: false, error: 'Email exceeds maximum permitted length.' };
  }
  // Standard RFC 5322 regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(trimmed)) {
    return { isValid: false, error: 'Please provide a valid email address (e.g. user@domain.com).' };
  }
  return { isValid: true };
}

/**
 * Validates text string length constraints.
 */
export function validateTextLength(
  value: string,
  fieldLabel: string,
  min: number,
  max: number
): { isValid: boolean; error?: string } {
  const trimmed = value.trim();
  if (!trimmed) {
    return { isValid: false, error: `${fieldLabel} is required.` };
  }
  if (trimmed.length < min) {
    return { isValid: false, error: `${fieldLabel} must be at least ${min} characters long.` };
  }
  if (trimmed.length > max) {
    return { isValid: false, error: `${fieldLabel} must not exceed ${max} characters.` };
  }
  return { isValid: true };
}

/**
 * Validates Announcement modal inputs.
 */
export function validateAnnouncement(
  title: string,
  message: string
): { isValid: boolean; errors: { title?: string; message?: string } } {
  const errors: { title?: string; message?: string } = {};

  const titleVal = validateTextLength(title, 'Announcement Title', 3, 100);
  if (!titleVal.isValid) {
    errors.title = titleVal.error;
  }

  const msgVal = validateTextLength(message, 'Broadcast Message', 5, 500);
  if (!msgVal.isValid) {
    errors.message = msgVal.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates Attendee Registration inputs.
 */
export function validateParticipant(
  name: string,
  email: string,
  team: string,
  role: string
): { isValid: boolean; errors: { name?: string; email?: string; team?: string; role?: string } } {
  const errors: { name?: string; email?: string; team?: string; role?: string } = {};

  const nameVal = validateTextLength(name, 'Full Name', 2, 80);
  if (!nameVal.isValid) {
    errors.name = nameVal.error;
  }

  const emailVal = validateEmail(email);
  if (!emailVal.isValid) {
    errors.email = emailVal.error;
  }

  if (!team || team.trim().length === 0) {
    errors.team = 'Hacker team is required.';
  }

  if (!role || role.trim().length === 0) {
    errors.role = 'Primary role is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates Matchmaking creation.
 */
export function validateMatch(
  teamA: string,
  teamB: string,
  arenaName: string,
  category: string
): { isValid: boolean; errors: { teamA?: string; teamB?: string; arena?: string; category?: string; general?: string } } {
  const errors: { teamA?: string; teamB?: string; arena?: string; category?: string; general?: string } = {};

  if (!teamA || !teamA.trim()) {
    errors.teamA = 'Team Alpha is required.';
  }
  if (!teamB || !teamB.trim()) {
    errors.teamB = 'Team Bravo is required.';
  }
  if (teamA && teamB && teamA.trim().toLowerCase() === teamB.trim().toLowerCase()) {
    errors.general = 'Team Alpha and Team Bravo cannot be the same team in a duel matchup.';
  }
  if (!arenaName || !arenaName.trim()) {
    errors.arena = 'Target arena must be selected.';
  }
  if (!category || !category.trim()) {
    errors.category = 'Duel category must be selected.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates Judging Rubric scoring input bounds [0.0 - 10.0].
 */
export function validateScore(score: number, criterionLabel: string): { isValid: boolean; error?: string } {
  if (typeof score !== 'number' || isNaN(score)) {
    return { isValid: false, error: `${criterionLabel} score must be a valid number.` };
  }
  if (score < 0 || score > 10) {
    return { isValid: false, error: `${criterionLabel} score must be between 0.0 and 10.0.` };
  }
  return { isValid: true };
}

/**
 * Validates Complete Judging Submission.
 */
export function validateEvaluation(
  projectName: string,
  teamName: string,
  innovation: number,
  execution: number,
  promptDesign: number,
  feedback: string
): {
  isValid: boolean;
  errors: {
    projectName?: string;
    teamName?: string;
    innovation?: string;
    execution?: string;
    promptDesign?: string;
    feedback?: string;
  };
} {
  const errors: {
    projectName?: string;
    teamName?: string;
    innovation?: string;
    execution?: string;
    promptDesign?: string;
    feedback?: string;
  } = {};

  const pNameVal = validateTextLength(projectName, 'Project Name', 2, 100);
  if (!pNameVal.isValid) errors.projectName = pNameVal.error;

  const tNameVal = validateTextLength(teamName, 'Team Name', 2, 80);
  if (!tNameVal.isValid) errors.teamName = tNameVal.error;

  const innVal = validateScore(innovation, 'Innovation');
  if (!innVal.isValid) errors.innovation = innVal.error;

  const execVal = validateScore(execution, 'Execution');
  if (!execVal.isValid) errors.execution = execVal.error;

  const pdVal = validateScore(promptDesign, 'Prompt Design');
  if (!pdVal.isValid) errors.promptDesign = pdVal.error;

  const fbVal = validateTextLength(feedback, 'Judge Feedback', 3, 600);
  if (!fbVal.isValid) errors.feedback = fbVal.error;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
