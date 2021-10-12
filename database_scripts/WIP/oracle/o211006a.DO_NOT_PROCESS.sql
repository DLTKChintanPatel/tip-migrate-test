/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/06/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Added DECIMAL_TOL, DECIMAL_TOL_X, DECIMAL_TOL_XX, DECIMAL_TOL_XXX, ANGLE_TOL, ANGLE_TOL_X, X_AXIS_SEGMENT_START, 
             X_AXIS_SEGMENT_END, Y_AXIS_SEGMENT_START, Y_AXIS_SEGMENT_END, INSPECTION_TYPE, UOM_TYPE fields to G_CHAR_MANAGEMENT and G_CHARMANAGEMENT_HIST
             Added CRIT_RECORD_LIST field to G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
 New Fields: DECIMAL_TOL
             DECIMAL_TOL_X
             DECIMAL_TOL_XX
             DECIMAL_TOL_XXX
             ANGLE_TOL
             ANGLE_TOL_X
             X_AXIS_SEGMENT_START
             X_AXIS_SEGMENT_END
             Y_AXIS_SEGMENT_START
             Y_AXIS_SEGMENT_END
             INSPECTION_TYPE
             UOM_TYPE
             CRIT_RECORD_LIST
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211006';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_X NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_X NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_XX NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_XX NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_XXX NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_XXX NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD ANGLE_TOL NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD ANGLE_TOL NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD ANGLE_TOL_X NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD ANGLE_TOL_X NUMBER(13, 6) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD X_AXIS_SEGMENT_START VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD X_AXIS_SEGMENT_START VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD X_AXIS_SEGMENT_END VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD X_AXIS_SEGMENT_END VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD Y_AXIS_SEGMENT_START VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD Y_AXIS_SEGMENT_START VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD Y_AXIS_SEGMENT_END VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD Y_AXIS_SEGMENT_END VARCHAR2(2 CHAR) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD INSPECTION_TYPE VARCHAR2(2 CHAR) DEFAULT ''RI'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD INSPECTION_TYPE VARCHAR2(2 CHAR) DEFAULT ''RI'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD UOM_TYPE VARCHAR2(1 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD UOM_TYPE VARCHAR2(1 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD CRIT_RECORD_LIST CLOB NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD CRIT_RECORD_LIST CLOB NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;
