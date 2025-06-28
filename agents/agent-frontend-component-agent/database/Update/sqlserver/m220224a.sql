/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7578
       desc: Update JOIN_TEXT of Q_JOIN table for NC (NCLINE, NCLINE_C, NCLINE_D)
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220224a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
		WHERE join_table = 'NCLINE' AND q_type = 'NC' AND join_level = 1;
	
	UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
		WHERE join_table = 'NCLINE_C' AND q_type = 'NC' AND join_level = 1;
	
	UPDATE q_join SET join_text = 'LEFT JOIN NCLINE_C NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT' 
		WHERE join_table = 'NCLINE_C' AND q_type = 'NC' AND join_level = 2;
	
	UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
		WHERE join_table = 'NCLINE_D' AND q_type = 'NC' AND join_level = 1;
	
	UPDATE q_join SET join_text = 'LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT' 
		WHERE join_table = 'NCLINE_D' AND q_type = 'NC' AND join_level = 2;
		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go