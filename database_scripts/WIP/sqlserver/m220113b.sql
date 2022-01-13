/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 01/13/2022
   versions: 10.0.0.16
      issue: TWJ-6580
	  desc: Updating DISPLAY_KEY field value for RMA_NUMBER in Q_FIELD table
            Adding RMA Number Evaluation in quick find query builder of CH module
 New Fields: 
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220113b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	select @cnt = count(1) from q_field where id = 479 AND DB_FIELD = 'CH_PRODUCT_STD.RETURN_AUTH_NUMBER';
	if @cnt > 0
	BEGIN
		update q_field set DISPLAY_KEY = 'RMA_NUMBER_PRODUCT' where id = 479;
    END;


    select @cnt = count(1) from q_field where id = 504 AND DB_FIELD = 'CH_EVALUATION.RETURN_AUTH_NUMBER';
	if @cnt > 0
	BEGIN
		update q_field set DISPLAY_KEY = 'RMA_NUMBER_EVALUATION' where id = 504;
    END;


    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 3 WHERE Q_TYPE = 'CH' AND Q_ORDER > 6;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CH' and q_field_id = 504;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CH', 504, 7, NULL, NULL, NULL);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go