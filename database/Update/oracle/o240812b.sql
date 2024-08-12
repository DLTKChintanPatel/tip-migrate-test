/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/12/2024
   versions: 10.18.4
      issue: 2191532
       desc: update existing data in DB
*/

DECLARE
	filename varchar(10);
	res NUMBER;

BEGIN
	filename := 'o240812b';
	res := update_begin_step(filename, '10.18.4');
	IF res = 1 then
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			
			UPDATE IM_MATERIAL_ALLOCATION
			SET IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE=(
				SELECT TCM_ALLOC_STAT.TRANSACTION_TYPE
				FROM TCM_ALLOC_STAT
				WHERE
					IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS=TCM_ALLOC_STAT.ALLOCATION_STATUS
					AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT=TCM_ALLOC_STAT.BUSINESS_UNIT
			)
			WHERE EXISTS (
				SELECT 1 FROM TCM_ALLOC_STAT
				WHERE
					IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS=TCM_ALLOC_STAT.ALLOCATION_STATUS
					AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT=TCM_ALLOC_STAT.BUSINESS_UNIT
			);
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			 update_end_step(filename);
			 commit;
		END;
	END If;
END;
/

Exit;