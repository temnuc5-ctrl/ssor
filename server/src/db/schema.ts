/**
 * ════════════════════════════════════════════════════════════════════
 *  SCHÉMA DE RÉFÉRENCE — point unique de vérité côté serveur
 * ════════════════════════════════════════════════════════════════════
 *
 * Toutes les tables et colonnes utilisées par SOR-AB sont déclarées ici.
 * Si la base réellement déployée diffère, seul ce fichier (et les mappers
 * de `server/src/domain/map.ts`) doit être adapté — aucune autre couche
 * ne connaît les noms de colonnes.
 *
 * Source : `supabase/migrations/0001_init.sql` (seul schéma fourni avec le
 * projet). Les tables `teams`, `supervisors`, `employees`, `sor_observations`,
 * `action_plans`, `assessments`, `assessment_scores`, `training_sessions` et
 * `training_attendance` sont lues telles quelles.
 *
 * IMPORTANT :
 *  - L'application ne crée, ne modifie et ne supprime AUCUNE table.
 *  - Aucune migration n'est exécutée automatiquement.
 *  - Les colonnes absentes du schéma ne sont pas inventées : le champ
 *    correspondant est exposé à `null`/`""`/`[]` (voir `docs/DATABASE-MAPPING.md`).
 */

export const TABLE = {
  teams: "teams",
  supervisors: "supervisors",
  employees: "employees",
  sors: "sor_observations",
  actions: "action_plans",
  assessments: "assessments",
  assessmentScores: "assessment_scores",
  trainings: "training_sessions",
  trainingAttendance: "training_attendance",
} as const;

/** Colonnes lues (ordre stable, utilisé pour les `select=` PostgREST). */
export const SELECT = {
  teams: "id,code,name,department,site,zone,shift",
  supervisors: "id,team_id,full_name,email,phone,hired_at",
  employees:
    "id,badge,full_name,job_title,team_id,supervisor_id,department,hired_at,status,productivity,quality,behavior,hse,teamwork,trend,evaluation_coverage",
  sors:
    "id,ref,observed_at,observer_id,employee_id,team_id,zone,category,type,risk_level,description,immediate_action,root_cause,corrective_action,status,validated_by,validated_at,created_at",
  actions: "id,ref,title,description,sor_id,team_id,owner_id,priority,created_at,due_date,status,progress",
  assessments:
    "id,ref,employee_id,evaluator_id,period,status,overall,strengths,improvements,recommended_actions,employee_feedback,justification,submitted_at,created_at",
  assessmentScores: "id,assessment_id,criterion_id,score,evidence",
  trainings:
    "id,ref,title,category,trainer,session_date,duration_hours,team_id,status,completion_rate,skills,required",
  trainingAttendance: "session_id,employee_id,attended",
} as const;

/* ------------------------------------------------------------------ */
/* Lignes brutes renvoyées par PostgREST                               */
/* ------------------------------------------------------------------ */
export interface TeamRow {
  id: string;
  code: string;
  name: string;
  department: string;
  site: string;
  zone: string;
  shift: string;
}

export interface SupervisorRow {
  id: string;
  team_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  hired_at: string | null;
}

export interface EmployeeRow {
  id: string;
  badge: string;
  full_name: string;
  job_title: string;
  team_id: string;
  supervisor_id: string | null;
  department: string;
  hired_at: string | null;
  status: string;
  productivity: number | string;
  quality: number | string;
  behavior: number | string;
  hse: number | string;
  teamwork: number | string;
  trend: number | string | null;
  evaluation_coverage: boolean;
}

export interface SorRow {
  id: string;
  ref: string;
  observed_at: string;
  observer_id: string | null;
  employee_id: string | null;
  team_id: string;
  zone: string;
  category: string;
  type: string;
  risk_level: string;
  description: string;
  immediate_action: string;
  root_cause: string | null;
  corrective_action: string | null;
  status: string;
  validated_by: string | null;
  validated_at: string | null;
  created_at: string;
}

export interface ActionRow {
  id: string;
  ref: string;
  title: string;
  description: string | null;
  sor_id: string | null;
  team_id: string;
  owner_id: string | null;
  priority: string;
  created_at: string;
  due_date: string;
  status: string;
  progress: number | string;
}

export interface AssessmentRow {
  id: string;
  ref: string;
  employee_id: string;
  evaluator_id: string | null;
  period: string;
  status: string;
  overall: number | string | null;
  strengths: string | null;
  improvements: string | null;
  recommended_actions: string | null;
  employee_feedback: string | null;
  justification: string | null;
  submitted_at: string | null;
  created_at: string;
}

export interface AssessmentScoreRow {
  id: string;
  assessment_id: string;
  criterion_id: string;
  score: number | null;
  evidence: string | null;
}

export interface TrainingRow {
  id: string;
  ref: string;
  title: string;
  category: string;
  trainer: string;
  session_date: string;
  duration_hours: number | string;
  team_id: string | null;
  status: string;
  completion_rate: number | string;
  skills: string[] | null;
  required: boolean;
}

export interface TrainingAttendanceRow {
  session_id: string;
  employee_id: string;
  attended: boolean;
}

/* ------------------------------------------------------------------ */
/* Valeurs autorisées par les contraintes CHECK du schéma              */
/* ------------------------------------------------------------------ */
/**
 * Ces listes sont la transcription exacte des contraintes CHECK de
 * `0001_init.sql`. Elles sont servies au client pour construire les
 * formulaires : l'interface ne peut donc pas proposer une valeur que la
 * base refuserait.
 */
export const REFERENCE = {
  sorCategories: [
    "Safe behavior",
    "At-risk behavior",
    "Environment",
    "Equipment",
    "Work procedure",
    "PPE",
    "Organization",
    "Other",
  ],
  sorTypes: ["Positive", "Improvement"],
  riskLevels: ["Low", "Medium", "High", "Critical"],
  sorStatuses: ["Open", "In review", "Action assigned", "Closed"],
  actionPriorities: ["Low", "Medium", "High", "Critical"],
  actionStatuses: ["New", "In progress", "Pending verification", "Completed", "Overdue"],
  assessmentStatuses: ["Draft", "Pending validation", "Validated"],
  trainingCategories: ["HSE", "Technical", "Behavioral", "Operational", "Leadership"],
  trainingStatuses: ["Completed", "In progress", "Scheduled", "Expired", "Cancelled"],
  employeeStatuses: ["active", "training", "on-leave", "review"],
  /** Pondération documentée du score global (30/25/20/15/10). */
  scoreWeights: { productivity: 30, quality: 25, behavior: 20, hse: 15, teamwork: 10 },
} as const;
