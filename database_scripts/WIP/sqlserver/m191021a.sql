-- correct what looks like a copy paste error in creating the operations for the subTierType

delete from q_operation 
where id in (252,253);

insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
  values ('252', 'WHICH_IS_BLANK', 'subTierType', '(col is null or col = '''')', 'text', 'F');
insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
  values ('253', 'TEXT_CONTAINED_IN_LIST', 'subTierType', 'col in (snip)', 'choicemulti', 'T');