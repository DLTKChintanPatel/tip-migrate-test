/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/18/2023
   versions: 10.18
   issue: TFS 1878151
   desc: UPDATE JOIN_TEXT for G_SKILLS_TO_EMP table 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231018a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
    select @cnt = count(1) from q_join where join_table = 'G_SKILLS_TO_EMP' and q_type = 'TM_PTS' and join_level = 1;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('G_SKILLS_TO_EMP', 'TM_PTS', 'LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT 
             AND G_SKILLS_TO_EMP.R_STATUS = ''A'' ', 1);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT 
             AND G_SKILLS_TO_EMP.R_STATUS = ''A'' ' 
			WHERE join_table = 'G_SKILLS_TO_EMP' and q_type = 'TM_PTS' and join_level = 1;
		END;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go