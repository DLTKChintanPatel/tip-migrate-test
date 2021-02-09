/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/09/2021
   versions: 10.0.0.16
      issue: TWJ-3768
       desc: Insert associated rows from RI_TRANSACT to RI_SERIAL table 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210209a'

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

        /*select @cnt = count(1) from Q_FIELD where ID = 952;
		if @cnt < 1*/
        begin 
            INSERT INTO RI_SERIAL (RECEIVER_NUM, PART_NUMBER, RI_SERIAL_SN, RI_STATUS, R_STATUS, BUSINESS_UNIT)
            SELECT RECEIVER_NUM, PART_NUMBER, BEGINNING_SN, 'O', 'A', BUSINESS_UNIT
            FROM RI_TRANSACT 
            WHERE BEGINNING_SN IS NOT NULL 
            AND R_STATUS = 'A'
            GROUP BY RECEIVER_NUM, PART_NUMBER, BEGINNING_SN, BUSINESS_UNIT, R_STATUS
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go