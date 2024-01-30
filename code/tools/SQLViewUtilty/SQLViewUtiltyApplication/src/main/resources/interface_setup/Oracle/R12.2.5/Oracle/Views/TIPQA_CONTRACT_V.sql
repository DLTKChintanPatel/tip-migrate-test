-- TIPWEB Default Contract view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_CONTRACT_V AS
SELECT
  [TIPQA_VIEW_ORA_VERSION] AS TIPQA_VIEW_VERSION,
  (PROJ.SEGMENT1 ||
    (SELECT concatenated_segment_delimiter
     FROM APPS.fnd_id_flex_structures
     WHERE id_flex_code = 'MTLL'
      AND ROWNUM = 1) || TASK.TASK_NUMBER) as PROJECT,
  (PROJ.NAME || ' - ' || TASK.TASK_NAME) as PROJECT_DESC,
  GREATEST(PROJ.LAST_UPDATE_DATE, NVL(v.LAST_UPDATE_DATE, '01-JAN-1900')) AS LAST_UPDATE_DATE,
  PROJ.ORG_ID as ORG_ID,
  v.k_number_disp CONTRACT,
  v.priority_code PRIORITY_RATING,
  'T' AS USE_PROJ_MRB_APPR,
  PG.ORGANIZATION_ID as ORGANIZATION_ID,
  TASK.PROJECT_ID,
  PROJ.SEGMENT1,
  TASK.TASK_ID,
  TASK.TASK_NUMBER,
  TASK.TASK_NAME,
  TASK.CREATION_DATE,
  TASK.TOP_TASK_ID,
  TASK.WBS_LEVEL
FROM
  APPS.PA_TASKS TASK,
  APPS.PA_PROJECTS_ALL PROJ,
  APPS.PJM_PROJECT_PARAMETERS PG,
  (SELECT DISTINCT
     okh.project_id,
     okh.k_number_disp,
     okh.priority_code,
     okh.LAST_UPDATE_DATE
   FROM
     apps.oke_k_headers okh,
     apps.oke_k_deliverables_vl okdv
   WHERE okh.k_header_id=okdv.k_header_id(+)) v
WHERE 1=1
  AND TASK.PROJECT_ID = PROJ.PROJECT_ID
  AND PROJ.project_id = v.project_id(+)
  AND PROJ.PROJECT_ID = PG.PROJECT_ID(+);