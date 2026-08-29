import { describe, it, expect } from 'vitest';
import {
  sanitizeInput,
  validateEmail,
  validateTextLength,
  validateAnnouncement,
  validateParticipant,
  validateMatch,
  validateScore,
  validateEvaluation,
} from './validation';

describe('Validation & Security Utilities', () => {
  describe('sanitizeInput', () => {
    it('escapes standard HTML special characters', () => {
      const dirty = '<script>alert("xss")</script>';
      const clean = sanitizeInput(dirty);
      expect(clean).not.toContain('<script>');
      expect(clean).not.toContain('</script>');
      expect(clean).toContain('&lt;');
      expect(clean).toContain('&gt;');
    });

    it('removes javascript: pseudo-protocols', () => {
      const dirty = 'javascript:alert(1)';
      const clean = sanitizeInput(dirty);
      expect(clean).toLowerCase().not.toContain('javascript:');
    });

    it('neutralizes inline event handlers like onerror and onclick', () => {
      const dirty = '<img src=x onerror=alert(1) />';
      const clean = sanitizeInput(dirty);
      expect(clean).not.toContain('onerror=');
      expect(clean).not.toContain('<img');
    });

    it('trims leading and trailing whitespace', () => {
      const dirty = '   Clean Content   ';
      expect(sanitizeInput(dirty)).toBe('Clean Content');
    });
  });

  describe('validateEmail', () => {
    it('accepts valid email addresses', () => {
      expect(validateEmail('hacker@eventflow.dev')).toBe(true);
      expect(validateEmail('sarah.connor@sub.cyber.ai')).toBe(true);
      expect(validateEmail('user+tag@domain.co.uk')).toBe(true);
    });

    it('rejects invalid email formats', () => {
      expect(validateEmail('')).toBe(false);
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('missing@domain')).toBe(false);
      expect(validateEmail('@domain.com')).toBe(false);
      expect(validateEmail('spaces in@email.com')).toBe(false);
    });
  });

  describe('validateTextLength', () => {
    it('validates minimum and maximum lengths correctly', () => {
      const result = validateTextLength('Hello', 'Field', 2, 10);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('fails when string is too short', () => {
      const result = validateTextLength('A', 'Project Name', 3, 10);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('at least 3 characters');
    });

    it('fails when string exceeds maximum length', () => {
      const result = validateTextLength('Super long content exceeding boundary', 'Short field', 1, 10);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('must not exceed 10 characters');
    });
  });

  describe('validateAnnouncement', () => {
    it('validates a valid announcement payload', () => {
      const res = validateAnnouncement(
        'Round 2 Commencing',
        'Please report to Arena Alpha immediately.',
        'urgent',
        'all'
      );
      expect(res.isValid).toBe(true);
      expect(Object.keys(res.errors).length).toBe(0);
    });

    it('returns errors for empty title or message', () => {
      const res = validateAnnouncement('', '', 'normal', 'all');
      expect(res.isValid).toBe(false);
      expect(res.errors.title).toBeDefined();
      expect(res.errors.message).toBeDefined();
    });
  });

  describe('validateParticipant', () => {
    it('approves valid participant data', () => {
      const res = validateParticipant(
        'Ada Lovelace',
        'ada@poeticalscience.org',
        'Quantum Pulse',
        'AI Researcher'
      );
      expect(res.isValid).toBe(true);
    });

    it('flags invalid email and short names', () => {
      const res = validateParticipant('A', 'notanemail', 'Team', 'Prompt Engineer');
      expect(res.isValid).toBe(false);
      expect(res.errors.name).toBeDefined();
      expect(res.errors.email).toBeDefined();
    });
  });

  describe('validateMatch', () => {
    it('validates two different combatants', () => {
      const res = validateMatch('Team A', 'Team B', 'Arena Alpha', 'Speed Optimization');
      expect(res.isValid).toBe(true);
    });

    it('rejects match where team fights itself', () => {
      const res = validateMatch('Team A', 'Team A', 'Arena Alpha', 'Speed Optimization');
      expect(res.isValid).toBe(false);
      expect(res.errors.teamB).toContain('distinct teams');
    });
  });

  describe('validateScore', () => {
    it('validates scores within the 0 to 10 range', () => {
      expect(validateScore(9.5, 'Innovation').isValid).toBe(true);
      expect(validateScore(0, 'Execution').isValid).toBe(true);
      expect(validateScore(10, 'Prompt Design').isValid).toBe(true);
    });

    it('rejects out of bounds scores', () => {
      expect(validateScore(-1, 'Score').isValid).toBe(false);
      expect(validateScore(10.5, 'Score').isValid).toBe(false);
      expect(validateScore(NaN, 'Score').isValid).toBe(false);
    });
  });

  describe('validateEvaluation', () => {
    it('validates a complete project rubric evaluation', () => {
      const res = validateEvaluation(
        'Autonomous Agents',
        'Matrix Swarms',
        9.0,
        8.5,
        9.8,
        'Excellent modular architecture.'
      );
      expect(res.isValid).toBe(true);
    });

    it('flags missing project details or invalid scores', () => {
      const res = validateEvaluation('', '', 15, 9.0, 9.0, '');
      expect(res.isValid).toBe(false);
      expect(res.errors.projectName).toBeDefined();
      expect(res.errors.teamName).toBeDefined();
      expect(res.errors.innovation).toBeDefined();
      expect(res.errors.feedback).toBeDefined();
    });
  });
});
