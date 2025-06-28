/*
   Quality Database Modification SQL Script
   Copyright (C) Deltek 1989-2024
   mods by: mwi
   date: 03/05/2024
   versions: 10.0.0.18
   issue: 2085545
   desc:  Create NC_POPUP table if it does not exist
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240305a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.18';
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
	set @ex = dbo.tableExists('NC_POPUP');
	if @ex < 1
	begin
	  CREATE TABLE NC_POPUP (
		NC_POPUP_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
		NCSN numeric(10, 0) NOT NULL,
	    NC_LETTER nvarchar(2) NOT NULL,
	    PHASE_NMBR nvarchar(7),
	    MFG_OPER nvarchar(5),
	    INSP_OPER nvarchar(5),
	    HISTORY nvarchar(5),
	    R_FACTOR nvarchar(3),
	    B_P_NMBR nvarchar(20),
	    B_P_REV nvarchar(3),
	    BP_SHT_NMBR nvarchar(3),
	    B_P_ZONE nvarchar(5),
	    STA nvarchar(10),
	    W_L nvarchar(10),
	    B_L nvarchar(8),
	    CHD nvarchar(8),
	    SURF nvarchar(5),
	    INSP_COMP nvarchar(1) NOT NULL,
	    COST_PLUS nvarchar(1) NOT NULL,
	    PART_TIME nvarchar(10),
	    SERIAL_NMBR nvarchar(1) NOT NULL,
	    UNIT_NMBR nvarchar(1) NOT NULL,
	    R_STATUS nvarchar(1) NOT NULL,
	    EXPIRE nvarchar(1),
	    REF_DOC nvarchar(12),
	    CUSTOM1 nvarchar(20),
	    CUSTOM2 nvarchar(20),
	    CUSTOM3 numeric(10, 0),
	    WORK_CENTER nvarchar(30),
	    MFG_OPER_DATE datetime,
	    NC_LETTER_ORD numeric(10, 0),
	    BUSINESS_UNIT nvarchar(3) NOT NULL,
	    CONSTRAINT NC_POPUP_PK PRIMARY KEY (NC_POPUP_PK) 
	  );
	end;
	

	set @ex = dbo.indexExists('NC_POPUP', 'NC_POPUP001');
	if @ex < 1
	begin
	    CREATE INDEX NC_POPUP001 ON NC_POPUP (NCSN, NC_LETTER, BUSINESS_UNIT);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go