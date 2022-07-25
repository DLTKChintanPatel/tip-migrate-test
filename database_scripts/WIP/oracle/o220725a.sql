/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 07/25/2022
   versions: WEB
   issue: TWJ-8121
   desc: Insert a row in G_ITEM_MASTER_EXT table
*/

DECLARE
    filename            varchar(10);
    res                  NUMBER;
	partNumber         varchar (50);
    businessUnit        varchar (3);
    itemMasterPK        NUMBER;
	CURSOR partNumberList
	IS
	SELECT  G_ITEM_MASTER.PART_NUMBER, G_ITEM_MASTER.BUSINESS_UNIT, G_ITEM_MASTER.G_ITEM_MASTER_PK
	FROM G_ITEM_MASTER
	LEFT JOIN  G_ITEM_MASTER_EXT  ON G_ITEM_MASTER.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT = G_ITEM_MASTER_EXT.BUSINESS_UNIT 
	WHERE G_ITEM_MASTER_EXT.PART_NUMBER IS NULL;
BEGIN
    filename := 'o220725a';
    res := update_begin_step(filename, '10.0.0.17');
    if res = 1 then
        Begin
            dbms_output.put_line(concat('skipped ', filename));
            RETURN;
        End;
    Else
        Begin
            dbms_output.put_line(concat('execute ', filename));
            -- ----------------------------------------------------------------------
            --			Put all SQL statements here
            -- ----------------------------------------------------------------------
        --    DECLARE
		--	CURSOR partNumberList
		--	IS
		--	SELECT  G_ITEM_MASTER.PART_NUMBER, G_ITEM_MASTER.BUSINESS_UNIT, G_ITEM_MASTER.G_ITEM_MASTER_PK
		--	FROM G_ITEM_MASTER
		--	LEFT JOIN  G_ITEM_MASTER_EXT  ON G_ITEM_MASTER.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT = G_ITEM_MASTER_EXT.BUSINESS_UNIT 
		--	WHERE G_ITEM_MASTER_EXT.PART_NUMBER IS NULL;
		    OPEN partNumberList;
			
			-- FOR value IN partNumberList
		 
			  LOOP
			    FETCH partNumberList INTO partNumber, businessUnit, itemMasterPK;
			   EXIT WHEN partNumberList % notfound;
               INSERT INTO G_ITEM_MASTER_EXT
						   ( SHELF_LIFE_WARNING_DAYS, SHELF_LIFE_DAYS_WIP , TEMPERATURE_CONTROLLED_ITEM, ROOM_LIFE_MINUTES, ROOM_LIFE_WARNING_MINUTES,
					  MINIMUM_WARMUP_MINUTES, REQUALIFICATION_LIMIT, CURE_TYPE, PART_NUMBER, BUSINESS_UNIT,
					  G_ITEM_MASTER_PK, PLANNING_APPROVAL_TYPE, MANUFACTURING_PLAN_REQUIRED, TRACE_BY_INVENTORY_ITEM_NUMBER, COOLER_LIFE_MINUTES, 
					  COOLER_LIFE_WARNING_MINUTES, TCM_OVER_CONSUMPTION_VLD, SEND_BUYER_MAT_OVER_CONS_NOTIF, REQUIRE_MANUFACTURE_DATE, WARN_DAYS_PAST_MANUFACTURE, 
					  SUPPRESS_MAT_ALLOC_TO_HOST, LIFE_LIMIT_DAYS, TREAT_INVENTORY_AS_SINGLE_ITEM, INTERVAL_CONTROLLED_ITEM, AVAILABLE_FOR_MTBF_REPORTING, 
					  MAT_HANDLING_LIFE_MINUTES, MAT_HANDLING_LIFE_WARN_MINUTES, AUTO_GEN_SN_WORK_ORDER, WO_SN_SUFF_PATTERN )
			   VALUES
					( NULL, NULL, 'F', NULL, NULL,
					  NULL, 0, 'N/A', partNumber, businessUnit, 
					  itemMasterPK, NULL, 'F', 'F', NULL,
					  NULL, 'N', 'F', 'F', 0, 
					  'F', 0, 'F', NULL, NULL, 
					  NULL, NULL, NULL, NULL );
					 
				END LOOP;
			CLOSE partNumberList;
            
			
			 
            

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;

    end;
End If;
END;
/
Exit;
