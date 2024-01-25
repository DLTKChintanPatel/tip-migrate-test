-- TIPWEB Default Project ID view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_PROJECT_V AS 
select
   [TIPQA_VIEW_ORA_VERSION]			  	  TIPQA_VIEW_VERSION
  ,  GREATEST(PROJ.LAST_UPDATE_DATE
  , TASK.LAST_UPDATE_DATE)                LAST_UPDATE_DATE
  , PROJ.CARRYING_OUT_ORGANIZATION_ID     ORGANIZATION_ID
  , PROJ.PROJECT_ID                       PROJECT_ID
  , PROJ.SEGMENT1 ||
    (SELECT concatenated_segment_delimiter
     FROM APPS.fnd_id_flex_structures
     WHERE id_flex_code = 'MTLL'
     AND ROWNUM = 1) || 
	TASK.TASK_NUMBER                   PROJECT
  , PROJ.DESCRIPTION                      PROJECT_DESCRIPTION
  , TASK.TASK_ID                          TASK_ID
  , TASK.TASK_NUMBER                      TASK_NUMBER
  , TASK.DESCRIPTION                      TASK_NAME
  , V.K_NUMBER_DISP                       CONTRACT
  , V.PRIORITY_CODE                       PRIORITY_RATING
  , 'F'                                   USE_PROJ_MRB_APPR
  , PG.PLANNING_GROUP                     PLANNING_GROUP
from
    APPS.PA_TASKS                         TASK
  , APPS.PA_PROJECTS_ALL                  PROJ
  , APPS.PJM_PROJECT_PARAMETERS           PG
  , (SELECT DISTINCT
        OKH.PROJECT_ID
      , OKH.K_NUMBER_DISP
      , OKH.priority_code
      , OKH.LAST_UPDATE_DATE
     from
        APPS.OKE_K_HEADERS                OKH
      , APPS.OKE_K_DELIVERABLES_VL        OKDV
     where OKH.K_HEADER_ID                = OKDV.K_HEADER_ID(+)) V
where 1 = 1
  and PROJ.PROJECT_ID                     = TASK.PROJECT_ID
  and PROJ.PROJECT_ID = V.PROJECT_ID(+)
  AND PROJ.CARRYING_OUT_ORGANIZATION_ID   = PG.ORGANIZATION_ID(+)
  AND PROJ.PROJECT_ID                     = PG.PROJECT_ID(+);