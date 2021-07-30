/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add new columns RISK_EVAL_ACCEPTABLE,RISK_EVAL_TOLERABLE,RISK_EVAL_UNDESIRABLE,RISK_EVAL_INTOLERABLE,RISK_EVAL_RARE
                             RISK_EVAL_IMPROBABLE,RISK_EVAL_POSSIBLE,RISK_EVAL_PROBABLE,RISK_PRIORITY_SPEC_RATIO
 */
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210727c'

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
	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_ACCEPTABLE');
	if @ex < 1
	begin
	    ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_ACCEPTABLE numeric(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_TOLERABLE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_TOLERABLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_UNDESIRABLE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_UNDESIRABLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_INTOLERABLE');
	if @ex < 1
	begin
        ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_INTOLERABLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_RARE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_RARE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_IMPROBABLE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_IMPROBABLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_POSSIBLE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_POSSIBLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_EVAL_PROBABLE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_PROBABLE NUMERIC(10,0);
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'RISK_PRIORITY_SPEC_RATIO');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_SPEC_RATIO NUMERIC(10,0);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go