/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Update Query Builder values
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190522c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	delete from q_type_quickfield where q_type = 'AM';
	delete from q_type_quickfield where q_type = 'CA';
	delete from q_type_quickfield where q_type = 'CH';
	delete from q_type_quickfield where q_type = 'DM';
	delete from q_type_quickfield where q_type = 'GT_AT';
	delete from q_type_quickfield where q_type = 'GT_MS';
	delete from q_type_quickfield where q_type = 'GT_PR';
	delete from q_type_quickfield where q_type = 'IP';
	delete from q_type_quickfield where q_type = 'NC';
	delete from q_type_quickfield where q_type = 'RI';
	delete from q_type_quickfield where q_type = 'SI';
	delete from q_type_quickfield where q_type = 'SM';
	delete from q_type_quickfield where q_type = 'SN_TC';
	delete from q_type_quickfield where q_type = 'TM_CLS';
	delete from q_type_quickfield where q_type = 'TM_CTP';
	delete from q_type_quickfield where q_type = 'TM_PM';
	delete from q_type_quickfield where q_type = 'TM_PTS';

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 21,   1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 22,   2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 26,   3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 27,   4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 33,   5);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 34,   6);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 23,   7);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 24,   8);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 25,   9);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 31,  10);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 46,  11);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 28,  12);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 48,  13);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('AM', 265, 14);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 53, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 84, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 49, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 71, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 89, 5);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 76, 6);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 158, 7);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 156, 8);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 155, 9);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 293, 10);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 302, 11);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CA', 299, 12);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CH', 439, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CH', 444, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CH', 475, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('CH', 479, 4);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 402, 1 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 403, 2 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 426, 3 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 424, 4 );

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_AT', 614, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_AT', 631, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_AT', 643, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_AT', 651, 4);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_MS', 542, 1);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('GT_PR', 542, 1);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 532, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 524, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 537, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 520, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('IP', 541, 5);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 115, 1 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 217, 2 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 132, 3 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 147, 4 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 127, 5 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 116, 6 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 121, 7 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 120, 8 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 122, 9 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 135, 10);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 244, 11);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 240, 12);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 246, 13);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 263, 14);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('NC', 262, 15);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('RI', 385, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('RI', 98, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('RI', 97, 3);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 361, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 98, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 97, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 362, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 92, 5);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 351, 6);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 104, 7);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 358, 8);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 359, 9);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 347, 10);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SI', 360, 11);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 2, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 1, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 4, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 3, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 316, 5);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 318, 6);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 10, 7);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 340, 8);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 14, 9);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SM', 8, 10);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 697, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 698, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 725, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('SN_TC', 726, 4);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 670, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 671, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 672, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 677, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CLS', 678, 5);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CTP', 590, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CTP', 591, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_CTP', 597, 3);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 653, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 654, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 658, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 660, 4);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PM', 666, 5);

	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 653, 1);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 654, 2);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 696, 3);
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('TM_PTS', 691, 4);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
