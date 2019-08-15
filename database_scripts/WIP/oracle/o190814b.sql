-- this script fixes a problem with a default value in the java code for the GT_MASTER.USE_AS_FREQ_ADJ field (was defaulting a T/F field to 'A'

update gt_master
set use_as_freq_adj = 'F'
where use_as_freq_adj <> 'T'
and use_as_freq_adj <> 'F';