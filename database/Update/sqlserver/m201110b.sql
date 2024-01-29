/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 11/10/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: UPDATE JOIN_TEXT FOR IP,RI,AM,DM,GT CUSTOM_DATA table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201110b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		
		select @cnt = count(1) from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 3;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'JOIN G_UI_CUSTOM_RECORDS gucr ON ATY.AM_TYPE_KEY = gucr.MODULE_FK AND ATY.TYPE_REV = gucr.MODULE_REV AND gucr.MODULE_NAME  = ''AM''', 3);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON ATY.AM_TYPE_KEY = gucr.MODULE_FK AND ATY.TYPE_REV = gucr.MODULE_REV AND gucr.MODULE_NAME  = ''AM''' 
			WHERE join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 3;
		END;
		
		select @cnt = count(1) from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 3;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'JOIN G_UI_CUSTOM_RECORDS gucr ON ITY.IP_TYPE_KEY = gucr.MODULE_FK  AND ITY.TYPE_REV = gucr.MODULE_REV AND gucr.MODULE_NAME  = ''IP''', 3);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON ITY.IP_TYPE_KEY = gucr.MODULE_FK AND ITY.TYPE_REV = gucr.MODULE_REV AND gucr.MODULE_NAME  = ''IP''' 
			WHERE join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 3;
		END;
		
		
		select @cnt = count(1) from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 3;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = 1 AND gucr.MODULE_NAME  = ''RI'' AND gucr.MODULE_REV = (Select MAX(gucr2.MODULE_REV)FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gucr.MODULE_FK AND gucr.MODULE_NAME  = ''RI'')', 3);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = 1 AND gucr.MODULE_NAME  = ''RI'' AND gucr.MODULE_REV = (Select MAX(gucr2.MODULE_REV)FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gucr.MODULE_FK AND gucr.MODULE_NAME  = ''RI'')' 
			WHERE join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 3;
		END;

		select @cnt = count(1) from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 3;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = dt.DM_TYPE_PK AND gucr.MODULE_NAME  = ''DM''', 3);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = dt.DM_TYPE_PK AND gucr.MODULE_NAME  = ''DM''' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 3;
		END;

        select @cnt = count(1) from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 3;
        if @cnt < 1
        BEGIN
            insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')', 3);
        End;
        else
        BEGIN
            UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')' 
            WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 3;
        END;
		
		select @cnt = count(1) from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 3;
        if @cnt < 1
        BEGIN
            insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')', 3);
        End;
        else
        BEGIN
            UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')' 
            WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 3;
        END;


        select @cnt = count(1) from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 3;
        if @cnt < 1
        BEGIN
            insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_PR', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')', 3);
        End;
        else
        BEGIN
            UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')' 
            WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 3;
        END;



        select @cnt = count(1) from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 3;
        if @cnt < 1
        BEGIN
            insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_AT', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')', 3);
        End;
        else
        BEGIN
            UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'' AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK AND gucr.MODULE_NAME  = ''GT'')' 
            WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 3;
        END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go