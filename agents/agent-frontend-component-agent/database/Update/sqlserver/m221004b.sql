/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/04/2022
   versions: 10.0.0.17
      issue: TWJ-8545
       desc: Update  FORCE_LOGINID_USE column for all Approval Group whose Supplier Access available.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @SupplierCount int
select @filename = 'm221004b'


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
		DECLARE @ApprovalGroupCursor CURSOR;
		DECLARE @ApprGroup NVARCHAR(8);
		DECLARE @BusinessUnit NVARCHAR(3);
		
		
		BEGIN
			SET @ApprovalGroupCursor = CURSOR FOR
			select APPROVAL_GROUP, BUSINESS_UNIT FROM  G_APPR_GROUPS            

			OPEN @ApprovalGroupCursor 
			FETCH NEXT FROM @ApprovalGroupCursor 
			INTO @ApprGroup, @BusinessUnit

			WHILE @@FETCH_STATUS = 0
			BEGIN
				BEGIN
				select @SupplierCount = COUNT(*) from G_APPR_GRP_SUPP_REL where APPROVAL_GROUP = @ApprGroup AND BUSINESS_UNIT = @BusinessUnit;	
				  
				  IF @SupplierCount > 0
					BEGIN
						UPDATE G_APPR_GROUPS SET FORCE_LOGINID_USE = 'F'
						WHERE APPROVAL_GROUP = @ApprGroup AND BUSINESS_UNIT = @BusinessUnit;
					END;
			   
				END	  	  
			 
				
			  FETCH NEXT FROM @ApprovalGroupCursor 
			  INTO @ApprGroup, @BusinessUnit
			END; 

			CLOSE @ApprovalGroupCursor ;
			DEALLOCATE @ApprovalGroupCursor;
		END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
