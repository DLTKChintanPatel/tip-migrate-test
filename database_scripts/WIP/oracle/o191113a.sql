-- Have all values for selection, WR 38383

delete from q_choice where op_id = '253';

insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 1, 'P', 'SUB_TIER_PRIMARY');
insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 2, 'S', 'SUB_TIER');
insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 3, 'B', 'SUB_TIER_BOTH');