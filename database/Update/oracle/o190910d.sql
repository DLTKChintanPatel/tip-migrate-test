/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/10/2019
    versions: WEB
      issue: 
       desc: Move AC_MENU to its own table for web
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190910d';
  res := update_begin_step(filename, '10.0.0.05');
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
		begin
			Execute Immediate
			'CREATE TABLE AC_MENU_WEB AS 
			SELECT MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC
			FROM AC_MENU';

			Execute Immediate
			'ALTER TABLE AC_MENU_WEB ADD CONSTRAINT AC_MENU_WEB_PK PRIMARY KEY (MENU_ID)';

			Execute Immediate
			'CREATE INDEX AC_MENU_WEB001 ON AC_MENU_WEB (MODULE_TYPE, MODULE_SEQ)';
		exception
		  WHEN already_exists THEN
			NULL;
		end;

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = REPLACE(MENU_ITEM_DESC, ''&'', '''')';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Login ID'' WHERE MENU_ID = 319';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Message of the Day'' WHERE MENU_ID = 370';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Audit Management'' WHERE MENU_ID = 388';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Pass or Fail Code'' WHERE MENU_ID = 442';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Corrective Action'' WHERE MENU_ID = 336';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Task Plan Template'' WHERE MENU_ID = 821';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Complaint Handling'' WHERE MENU_ID = 503';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Task Code'' WHERE MENU_ID = 952';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''DM Escalation'' WHERE MENU_ID = 666';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''DM Void Document'' WHERE MENU_ID = 685';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Task Plan Template'' WHERE MENU_ID = 951';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Header Page Setup'' WHERE MENU_ID = 744';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Nonconformance'' WHERE MENU_ID = 349';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Disposition Code'' WHERE MENU_ID = 190';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Task Plan Template'' WHERE MENU_ID = 781';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''NC Type Setup'' WHERE MENU_ID = 209';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''SPC Past Results'' WHERE MENU_ID = 387';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Capability Code'' WHERE MENU_ID = 581';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Supplier Letter Type'' WHERE MENU_ID = 69';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Supplier Category'' WHERE MENU_ID = 78';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Job Type'' WHERE MENU_ID = 619';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Repair'' WHERE MENU_ID = 296';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Inventory'' WHERE MENU_ID = 493';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Transaction'' WHERE MENU_ID = 610';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Category'' WHERE MENU_ID = 263';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Status'' WHERE MENU_ID = 266';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Procedure Code'' WHERE MENU_ID = 272';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Classification'' WHERE MENU_ID = 538';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Limitation'' WHERE MENU_ID = 643';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Asset Criticality Code'' WHERE MENU_ID = 945';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = ''Letter Distribution'' WHERE MENU_ID = 21';

    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1037;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1037, ''MD'', 51, 953, ''F'', ''frmMachineCode'', ''Machine Code'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1038;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1038, ''MD'', 52, 953, ''F'', ''frmContractToLocation'', ''Contract To Location Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1039;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1039, ''MD'', 53, 953, ''F'', ''frmContractToProgram'', ''Contract To Program Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1040;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1040, ''MD'', 54, 953, ''F'', ''frmDayOfWeek'', ''Day of Week'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1041;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1041, ''MD'', 55, 953, ''F'', ''frmDefectLocToDefect'', ''Defect Location to Defect Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1042;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1042, ''MD'', 56, 953, ''F'', ''frmDefectToFactory'', ''Defect To Factory Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1043;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1043, ''MD'', 57, 953, ''F'', ''frmFactoryToDefect'', ''Factory To Defect Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1044;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1044, ''MD'', 58, 953, ''F'', ''frmFactoryToOperation'', ''Factory To Operation Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1045;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1045, ''MD'', 59, 953, ''F'', ''frmProcessToDefect'', ''Process to Defect Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1046;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1046, ''MD'', 60, 953, ''F'', ''frmProgramToProject'', ''Program to Project Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1047;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1047, ''MD'', 61, 953, ''F'', ''frmProjectToProgram'', ''Project to Program Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1048;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1048, ''MD'', 62, 953, ''F'', ''frmInspectionLevel'', ''Inspection Level'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1049;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1049, ''MD'', 63, 953, ''F'', ''frmInspLevelToLotQty'', ''Inspection Level to Lot Quantity Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1050;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1050, ''MD'', 64, 953, ''F'', ''frmSampleMethod'', ''Sample Method'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1051;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1051, ''MD'', 65, 953, ''F'', ''frmSampleMethodToSize'', ''Sample Method to Sample Size Relation'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1052;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1052, ''SR'', 43, 467, ''F'', ''frmQualitativeIndicator'', ''Qualitative Indicator'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1053;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1053, ''MD'', 66, 953, ''F'', ''frmWarehouse'', ''Warehouse'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1054;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1054, ''MD'', 67, 953, ''F'', ''frmWorkCenter'', ''Work Center'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1055;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1055, ''MD'', 68, 953, ''F'', ''frmWorkOrderType'', ''Work Order Type'')';
    end if;
    
		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1037, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 307';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1038, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 562'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1039, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 561'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1040, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 206'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1041, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 500'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1042, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 203'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1043, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 202'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1044, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 591'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1045, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 745'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1046, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 796'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1047, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 632'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1048, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 103'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1049, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 102'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1050, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 100'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1051, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 101'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1053, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 585'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1054, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 196'; 

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, ''MD'', ACCESS_TYPE, 0, 1055, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 792';  

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (12, 28, 31, 32, 34, 35, 39, 42, 43, 46, 48, 49, 50, 51, 52, 53, 54, 55, 63, 67, 71, 72, 75, 93, 94, 95, 96, 98, 99)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (100, 101, 102, 103, 113, 114, 115, 116, 117, 122, 123, 124, 126, 127, 136, 137, 138, 139, 140, 141, 143, 144, 145, 146, 147, 148, 149, 150, 153, 159, 161, 162, 163, 164, 166, 167, 169, 170, 171, 173, 174, 176, 177, 179, 180,  189, 191, 193, 194, 195, 196, 198)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (201, 202, 203, 206, 207, 208, 219, 220, 221, 222, 224, 225, 226, 235, 236, 237, 241, 242, 245, 268, 270, 280, 281, 286, 294, 295, 297, 298)'; 

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (301, 303, 304, 306, 307, 308, 309, 310, 311, 312, 316, 337, 338, 339, 342, 343, 347, 348, 350, 352, 353, 354, 355, 356, 357, 358, 359, 363, 365, 366, 367, 368, 371, 380, 381, 382, 383, 390, 399)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (400, 401, 403, 404, 414, 417, 418, 419, 420, 421, 422, 423, 426, 427, 428, 432, 433, 434, 435, 436, 437, 440, 450, 451, 453, 454, 455, 458, 459, 462, 463, 464, 465, 469, 470, 471, 473, 479, 483, 486, 491, 492, 494, 495, 496, 497, 498, 499)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (500, 501, 504, 513, 514, 515, 516, 517, 518, 519, 520, 521, 524, 531, 532, 533, 534, 536, 537, 543, 547, 548, 549, 550, 551, 553, 559, 560, 561, 562, 565, 566, 567, 568, 569, 573, 580, 583, 584, 585, 586, 587, 589, 590, 591, 595, 596, 599)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (600, 605, 606, 608, 609, 613, 614, 615, 618, 623, 624, 625, 626, 627, 629, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 640, 641, 642, 644, 647, 663, 664, 665, 673, 677, 680, 681, 682, 689)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (727, 728, 729, 730, 731, 732, 733, 734, 735, 738, 739, 740, 741, 742, 745, 748, 750, 751, 752, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 770, 771, 772, 773, 774, 775, 778, 779, 780, 782, 783, 785, 790, 791, 792, 793, 796, 797, 799)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (800, 805, 806, 807, 808, 809, 810, 811, 813, 818, 825, 872, 873, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 885, 886, 887, 888, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898, 899)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (900, 901, 902, 903, 904, 905, 906, 914, 915, 916, 917, 918, 919, 920, 921, 922, 923, 924, 925, 926, 928, 929, 930, 931, 933, 934, 935, 944, 956, 961, 968, 970, 971, 975, 979, 983, 984, 991, 993, 994, 995, 997)';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MODULE_TYPE = ''PS''';

		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MODULE_TYPE = ''SPR''';

		Execute Immediate
		'DELETE FROM AC_MENU WHERE MENU_ID >= 1012';
		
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