/*
  TIPQA DELTEK V7.1.1.42 Script
  SQL used to create User, Schema, and install update Procedure
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  bsb 11/4/2014 28814 RDN says blank lines can mess up some customers after END tipqa_update_view; there was two blank lines removing.
  qrs 7/30/2013 #26191: Updated to upper case for possible CP7 implementation issues.
  rjw 12/10/09: Add schema variable
  Function to Insert/Update information about TIPQA views applied to 
    Interface applications.
  
  Function tipqa_update_view need only be created once, this 
    is the function we use during view create/update to record
    the information in the TIPQA_INTERFACE_VIEWS table.
  
  The PRAGMA is necessary if this function is called from a SELECT statement,
    as the default transaction started by a SELECT is read-only.
  bsb 11/13/13 26803 Robert rewrote this

*/

CREATE OR REPLACE FUNCTION <TIPQAWEBVIEW>.tipqa_update_view (p_viewsn NUMBER, p_view_name VARCHAR2, p_description VARCHAR2) RETURN NUMBER AS
PRAGMA AUTONOMOUS_TRANSACTION;
	v_viewsn tipqa_interface_views.viewsn%TYPE;
	v_view_name tipqa_interface_views.view_name%TYPE;
	v_description tipqa_interface_views.description%TYPE;
	v_date_modified tipqa_interface_views.date_modified%TYPE;
	v_new_row BOOLEAN;
BEGIN
	dbms_output.put_line( 'update_view begin' );
	v_new_row := FALSE;
	-- If we've already done this update step, then we don't need to do it again.
	BEGIN
		dbms_output.put_line( 'update_view select' );
		SELECT viewsn, view_name, description INTO v_viewsn, v_view_name, v_description
			FROM <TIPQAWEBVIEW>.tipqa_interface_views
	WHERE view_name = p_view_name;
	EXCEPTION
		WHEN NO_DATA_FOUND THEN
			v_new_row := TRUE;
		WHEN OTHERS THEN
			RAISE;
	END;
	IF v_viewsn = p_viewsn THEN
		dbms_output.put_line( 'update_view found' );
		v_new_row := FALSE;
	END IF;
	-- All seems well. Continue.
	IF v_new_row = TRUE THEN
		dbms_output.put_line( 'v_new_row true' );
		INSERT INTO <TIPQAWEBVIEW>.tipqa_interface_views (viewsn, view_name, description, date_modified) 
			VALUES (p_viewsn, p_view_name, p_description, SYSDATE);
	ELSE
		dbms_output.put_line( 'v_new_row false' );
		UPDATE <TIPQAWEBVIEW>.tipqa_interface_views
		SET viewsn = p_viewsn, description = p_description, date_modified = SYSDATE
			WHERE view_name = p_view_name;
	END IF; 
	COMMIT;
	RETURN 1;
-- On ANY exception, call for skip of update step. Consider adding DBMS_OUTPUT here, 
-- and possibly changing each "RETURN 0" to return a different number, in order to 
-- more easily track down update errors.
	EXCEPTION
		WHEN OTHERS THEN
			RETURN 0;
END tipqa_update_view;
/
COMMIT;
