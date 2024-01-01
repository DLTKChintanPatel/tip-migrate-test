/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 12/32/2023
   versions: 10.18
      issue: 
       desc: Add Primary key for DATA_SEGMENT_SUP_OVERRIDE
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int
select @filename = 'mhab-pk-1'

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

    -- create primary key constraint for CA_6M_POPUP_PK column of CA_6M_POPUP table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'CA_6M_POPUP')
        BEGIN
            SET @ex = dbo.indexExists('CA_6M_POPUP', 'CA_6M_POPUP_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX CA_6M_POPUP.CA_6M_POPUP_PK;
            END;

            ALTER TABLE CA_6M_POPUP ADD CONSTRAINT CA_6M_POPUP_PK PRIMARY KEY (CA_6M_POPUP_PK);
        END
    END
    
    -- create primary key constraint for DATA_SEGMENT_SUP_OVERRIDE_PK column of DATA_SEGMENT_SUP_OVERRIDE table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'DATA_SEGMENT_SUP_OVERRIDE')
        BEGIN
            SET @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
            IF @ex > 0
            BEGIN
              DROP INDEX DATA_SEGMENT_SUP_OVERRIDE.DATA_SEGMENT_SUP_OVERRIDE_PK;
            END;

            ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE ADD CONSTRAINT DATA_SEGMENT_SUP_OVERRIDE_PK PRIMARY KEY (DATA_SEGMENT_SUP_OVERRIDE_PK);
        END
    END

    -- create primary key constraint for G_AUTO_LEVEL_PK column of G_AUTO_LEVEL table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'G_AUTO_LEVEL')
        BEGIN
            SET @ex = dbo.indexExists('G_AUTO_LEVEL', 'G_AUTO_LEVEL_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX G_AUTO_LEVEL.G_AUTO_LEVEL_PK;
            END;

            ALTER TABLE G_AUTO_LEVEL ADD CONSTRAINT G_AUTO_LEVEL_PK PRIMARY KEY (G_AUTO_LEVEL_PK);
        END
    END

    -- create primary key constraint for G_LOT_TRANSACTIONS_PK column of G_LOT_TRANSACTIONS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'G_LOT_TRANSACTIONS')
        BEGIN
            SET @ex = dbo.indexExists('G_LOT_TRANSACTIONS', 'G_LOT_TRANSACTIONS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX G_LOT_TRANSACTIONS.G_LOT_TRANSACTIONS_PK;
            END;

            ALTER TABLE G_LOT_TRANSACTIONS ADD CONSTRAINT G_LOT_TRANSACTIONS_PK PRIMARY KEY (G_LOT_TRANSACTIONS_PK);
        END
    END

    -- create primary key constraint for G_SN_TRANSACTIONS_PK column of G_SN_TRANSACTIONS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'G_SN_TRANSACTIONS')
        BEGIN
            SET @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX G_SN_TRANSACTIONS.G_SN_TRANSACTIONS_PK;
            END;

             ALTER TABLE G_SN_TRANSACTIONS ADD CONSTRAINT G_SN_TRANSACTIONS_PK PRIMARY KEY (G_SN_TRANSACTIONS_PK);
        END
    END

    -- create primary key constraint for IP_CRIT_REQ_TOOLS_PK column of IP_CRIT_REQ_TOOLS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'IP_CRIT_REQ_TOOLS')
        BEGIN
            SET @ex = dbo.indexExists('IP_CRIT_REQ_TOOLS', 'IP_CRIT_REQ_TOOLS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX IP_CRIT_REQ_TOOLS.IP_CRIT_REQ_TOOLS_PK;
            END;

            ALTER TABLE IP_CRIT_REQ_TOOLS ADD CONSTRAINT IP_CRIT_REQ_TOOLS_PK PRIMARY KEY (IP_CRIT_REQ_TOOLS_PK);
        END
    END

    -- create primary key constraint for MATERIAL_EXPIR_SUP_OVERRIDE_PK column of MATERIAL_EXPIR_SUP_OVERRIDE table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'MATERIAL_EXPIR_SUP_OVERRIDE')
        BEGIN
            SET @ex = dbo.indexExists('MATERIAL_EXPIR_SUP_OVERRIDE', 'MATERIAL_EXPIR_SUP_OVERRIDE_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX MATERIAL_EXPIR_SUP_OVERRIDE.MATERIAL_EXPIR_SUP_OVERRIDE_PK;
            END;

            ALTER TABLE MATERIAL_EXPIR_SUP_OVERRIDE ADD CONSTRAINT MATERIAL_EXPIR_SUP_OVERRIDE_PK PRIMARY KEY (MATERIAL_EXPIR_SUP_OVERRIDE_PK);
        END
    END

    -- create primary key constraint for OP_CRIT_REQ_TOOLS_PK column of OP_CRIT_REQ_TOOLS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'OP_CRIT_REQ_TOOLS')
        BEGIN
            SET @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX OP_CRIT_REQ_TOOLS.OP_CRIT_REQ_TOOLS_PK;
            END;

            ALTER TABLE OP_CRIT_REQ_TOOLS ADD CONSTRAINT OP_CRIT_REQ_TOOLS_PK PRIMARY KEY (OP_CRIT_REQ_TOOLS_PK);
        END
    END

    -- create primary key constraint for SN_SPEC_INSTRUCTIONS_PK column of SN_SPEC_INSTRUCTIONS_EXT table
--     BEGIN
--         IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'SN_SPEC_INSTRUCTIONS_EXT')
--         BEGIN
--             SET @ex = dbo.indexExists('SN_SPEC_INSTRUCTIONS_EXT', 'SN_SPEC_INSTRUCTIONS_PK');
--             IF @ex > 0
--             BEGIN
--                 DROP INDEX SN_SPEC_INSTRUCTIONS_EXT.SN_SPEC_INSTRUCTIONS_PK;
--             END;
--
--             ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD CONSTRAINT SN_SPEC_INSTRUCTIONS_PK PRIMARY KEY (SN_SPEC_INSTRUCTIONS_PK);
--         END
--     END

    -- create primary key constraint for STG_LOT_TRANSACTIONS_ID column of STG_LOT_TRANSACTIONS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'STG_LOT_TRANSACTIONS')
        BEGIN
            SET @ex = dbo.indexExists('STG_LOT_TRANSACTIONS', 'STG_LOT_TRANSACTIONS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX STG_LOT_TRANSACTIONS.STG_LOT_TRANSACTIONS_PK;
            END;

            ALTER TABLE STG_LOT_TRANSACTIONS ADD CONSTRAINT STG_LOT_TRANSACTIONS_PK PRIMARY KEY (STG_LOT_TRANSACTIONS_ID);
        END
    END

    -- create primary key constraint for STG_SN_TRANSACTIONS_ID column of STG_SN_TRANSACTIONS table
    BEGIN
        IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS WHERE CONSTRAINT_TYPE = 'PRIMARY KEY' AND TABLE_NAME = 'STG_SN_TRANSACTIONS')
        BEGIN
            SET @ex = dbo.indexExists('STG_SN_TRANSACTIONS', 'STG_SN_TRANSACTIONS_PK');
            IF @ex > 0
            BEGIN
                DROP INDEX STG_SN_TRANSACTIONS.STG_SN_TRANSACTIONS_PK;
            END;

            ALTER TABLE STG_SN_TRANSACTIONS ADD CONSTRAINT STG_SN_TRANSACTIONS_PK PRIMARY KEY (STG_SN_TRANSACTIONS_ID);
        END
    END



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go