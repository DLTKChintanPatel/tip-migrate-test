package com.tiptech.tipqadatamodel.enums;

import com.tiptech.tipqadatamodel.dto.JoinInfoDTO;

import java.util.HashMap;
import java.util.Map;

/*Relation info with child table of those tables that doesn't have Bu column.*/
public enum TableRelationInfo {
    // Tables for which only matching data will be fetched.
    AC_ID_ASSOCIATION(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_ID_ASSOCIATION_AUDIT(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_ID_COUNTRY_CODE_REL(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_ID_COUNTRY_CODE_REL_AUDIT(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_IDS(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_IDS_AUDIT(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    AC_ITEM_MASTER_UI_CONFIG(new JoinInfoDTO("AC_SECURITY_GROUP", new String[] {"SECURITY_GROUP"}, new String[] {"SECURITY_GROUP"})),
    AC_SECURITY_GROUP_EXT(new JoinInfoDTO("AC_SECURITY_GROUP", new String[] {"AC_SECURITY_GROUP_PK"}, new String[] {"AC_SECURITY_GROUP_PK"})),
    CA_6M_POPUP_CODES_REL(new JoinInfoDTO("CA_6M_POPUP", new String[] {"CA_6M_POPUP_PK"}, new String[] {"CA_6M_POPUP_PK"})),
    CONDITIONAL_FORMAT(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"OWNER_ID"})),
    CONDTNL_FRMT_EMAIL_HIST(new JoinInfoDTO("CONDITIONAL_FORMAT", new String[] {"CONDITIONAL_FORMAT_ID"}, new String[] {"CONDITIONAL_FORMAT_ID"})),
    CONDTNL_FRMT_EMAIL_RCPNT(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"OWNER_ID"})),
    G_AGENT_OPTIONS(new JoinInfoDTO("G_AGENT_STATUS", new String[] {"AGENT_OPTIONS_PK"}, new String[] {"AGENT_OPTIONS_PK"})),
    G_AGENT_STATUS(new JoinInfoDTO("G_AGENTS", new String[] {"AGENT_PK"}, new String[] {"AGENT_PK"})),
    G_AUTO_LEVEL_EXT(new JoinInfoDTO("G_AUTO_LEVEL", new String[] {"G_AUTO_LEVEL_PK"}, new String[] {"G_AUTO_LEVEL_PK"})),
    G_COUNTRY_CODE(new JoinInfoDTO("AC_ID_COUNTRY_CODE_REL_AUDIT", new String[] {"COUNTRY_CODE"}, new String[] {"COUNTRY_CODE"})),
    G_DASHBOARD_VALUE_WEB(new JoinInfoDTO("G_DASHBOARD_USER_WEB", new String[] {"ITEM_ID"}, new String[] {"ITEM_ID"})),
    G_INTERFACE_PROFILE(new JoinInfoDTO("G_INTERFACE_PROFILE_BU", new String[] {"PROFILE_NAME"}, new String[] {"PROFILE_NAME"})),
    G_MIN_SAMPLE(new JoinInfoDTO("G_AUTO_LEVEL", new String[] {"AQL"}, new String[] {"AQL"})),
    G_UI_ASSET_SPEC_DATA(new JoinInfoDTO("G_UI_ELEMENTS", new String[] {"ELEMENT_ID"}, new String[] {"G_UI_ELEMENTS_ID"})),
    G_UI_CUSTOM_RECORDS(new JoinInfoDTO("G_UI_ELEMENTS", new String[] {"G_UI_ELEMENTS_PK", "REVISION"}, new String[]{"MODULE_FK", "MODULE_REV"})),
    G_UI_RECORDS_TO_ELEMENTS(new JoinInfoDTO("G_UI_ELEMENTS", new String[] {"G_UI_ELEMENTS_PK"}, new String[] {"G_UI_ELEMENTS_PK"})),
    G_USER_SETTINGS(new JoinInfoDTO("AC_IDS_BUM", new String[] {"LOGINID"}, new String[] {"LOGINID"})),
    G_USER_SETTINGS_TO_SECURITY(new JoinInfoDTO("AC_SECURITY_GROUP", new String[] {"AC_SECURITY_GROUP_PK"}, new String[] {"AC_SECURITY_GROUP_PK"})),
    G_VENDOR_SUBTIERS(new JoinInfoDTO("G_VENDOR_SITES", new String[] {"G_VENDOR_SITES_PK"}, new String[] {"G_VENDOR_SITES_PK"})),
    G_VENDOR_SUBTIERS_HIST(new JoinInfoDTO("G_VENDOR_SITES", new String[] {"G_VENDOR_SITES_PK"}, new String[] {"G_VENDOR_SITES_PK"})),
    INT_PERSONNEL(new JoinInfoDTO("INT_PERSONNEL_BUM", new String[] {"PERSONNEL_ID"}, new String[] {"PERSONNEL_ID"})),
    IP_COMM_TO_CRIT_EXT(new JoinInfoDTO("IP_COMM_TO_CRIT", new String[] {"IP_COMM_TO_CRIT_PK"}, new String[] {"IP_COMM_TO_CRIT_PK"})),
    IP_OPERATION_TO_CRIT_EXT(new JoinInfoDTO("IP_OPERATION_TO_CRIT", new String[] {"IP_OPERATION_TO_CRIT_PK"}, new String[] {"IP_OPERATION_TO_CRIT_PK"})),
    IP_PGRP_TO_CRIT_EXT(new JoinInfoDTO("IP_PGRP_TO_CRIT", new String[] {"IP_PGRP_TO_CRIT_PK"}, new String[] {"IP_PGRP_TO_CRIT_PK"})),
    IP_PROCESS_TO_CRIT_EXT(new JoinInfoDTO("IP_PROCESS_TO_CRIT", new String[] {"IP_PROCESS_TO_CRIT_PK"}, new String[] {"IP_PROCESS_TO_CRIT_PK"})),
    OPERATION_TIME_LAPSE_DATA(new JoinInfoDTO("G_OPERATION", new String[] {"G_OPERATION_PK"}, new String[] {"G_OPERATION_PK"})),
    OP_TIME_LAPSE_BATCH_REL(new JoinInfoDTO("SFE_BATCH_RECORDS", new String[] {"SNSN"}, new String[] {"SNSN"})),
    Q_SAVED_QUERY_SEC_GRP_REL(new JoinInfoDTO("Q_SAVED_QUERY", new String[] {"ID"}, new String[] {"Q_SAVED_QUERY_ID"})),
    SFE_BATCH_TO_SERIAL_NUMS(new JoinInfoDTO("SFE_BATCH_RECORDS", new String[] {"SFE_BATCH_RECORDS_PK"}, new String[] {"SFE_BATCH_RECORDS_PK"})),
    SN_ASSET_CUSTOM_DATA(new JoinInfoDTO("SN_CUSTOM_DATA", new String[] {"SN_CUSTOM_DATA_PK"}, new String[] {"SN_CUSTOM_DATA_PK"})),
    SN_BOM_LOWER_EXT(new JoinInfoDTO("SN_BOM_LOWER", new String[] {"SN_BOM_LOWER_PK"}, new String[] {"SN_BOM_LOWER_PK"})),
    SN_LOWER_LEVEL_EXT(new JoinInfoDTO("SN_LOWER_LEVEL", new String[] {"SN_LOWER_LEVEL_PK"}, new String[] {"SN_LOWER_LEVEL_PK"})),
    SN_SETUP_EXT(new JoinInfoDTO("SN_SETUP", new String[] {"SN_SETUP_PK"}, new String[] {"SN_SETUP_PK"})),
    SR_COMM_STATUS_AUDIT_EXT(new JoinInfoDTO("SR_COMMODITY_STATUS_AUDIT", new String[] {"SR_COMMODITY_STATUS_AUDIT_PK"}, new String[] {"SR_COMMODITY_STATUS_AUDIT_PK"})),
    SR_PART_NUM_STATUS_AUDIT_EXT(new JoinInfoDTO("SR_PART_NUMBER_STATUS_AUDIT", new String[] {"SR_PART_NUM_STATUS_AUDIT_PK"}, new String[] {"SR_PART_NUM_STATUS_AUDIT_PK"})),
    SR_PN_CERT_AUDIT_EXT(new JoinInfoDTO("SR_PN_CERT_AUDIT", new String[] {"SR_PN_CERT_AUDIT_PK"}, new String[] {"SR_PN_CERT_AUDIT_PK"})),
    STG_PERSONNEL(new JoinInfoDTO("STG_PERSONNEL_BUM", new String[] {"PERSONNEL_ID"}, new String[] {"PERSONNEL_ID"})),
    TM_PERSONNEL(new JoinInfoDTO("TM_PERSONNEL_BUM", new String[] {"PISN"}, new String[] {"PISN"})),
    TM_PERSONNEL_AUDIT(new JoinInfoDTO("TM_PERSONNEL_BUM", new String[] {"PISN"}, new String[] {"PISN"})),
    TM_PERSONNEL_SIGNATURES(new JoinInfoDTO("TM_PERSONNEL_BUM", new String[] {"PISN"}, new String[] {"PISN"})),


    // Tables for which all data should be fetched
    Q_CHOICE(new JoinInfoDTO()),
    Q_FIELD(new JoinInfoDTO()),
    Q_JOIN(new JoinInfoDTO()),
    Q_OP_GROUP(new JoinInfoDTO()),
    Q_OPERATION(new JoinInfoDTO()),
    Q_TYPE_FIELDS(new JoinInfoDTO()),
    Q_TYPE_QUICKFIELD(new JoinInfoDTO()),
    CONDITIONAL_OPERATION(new JoinInfoDTO()),
    CONDITIONAL_OP_GROUP(new JoinInfoDTO()),
    CONDITIONAL_FIELD(new JoinInfoDTO()),
    G_SETUP(new JoinInfoDTO()),
    AC_MENU_WEB(new JoinInfoDTO()),
    CA_STATUS(new JoinInfoDTO()),
    G_AGENT_SERVERS(new JoinInfoDTO()),
    G_DASHBOARD_CHART(new JoinInfoDTO()),
    G_DASHBOARD_CONFIG_WEB(new JoinInfoDTO()),
    G_HELP(new JoinInfoDTO()),
    G_MODULES(new JoinInfoDTO()),
    G_UPGRADE_INFO(new JoinInfoDTO()),
    MSG_JOB(new JoinInfoDTO()),
    NC_STATUS(new JoinInfoDTO()),
    SERVICE_REG(new JoinInfoDTO()),
    SQL_UPDATE(new JoinInfoDTO()),
    Z_GLOBAL_ID(new JoinInfoDTO()),
    AAT_IN(new JoinInfoDTO()),
    AAT_OUT(new JoinInfoDTO()),
    AC_MENU(new JoinInfoDTO()),
    G_AGENT_SERVERS_V(new JoinInfoDTO()),
    G_DASHBOARD_CONFIG(new JoinInfoDTO()),
    G_DASHBOARD_VALUE(new JoinInfoDTO()),
    G_FORM_LAYOUT_FIELDS(new JoinInfoDTO()),
    G_HOST_SERVICE_SYSTEM(new JoinInfoDTO()),
    G_LAST_UPDATE(new JoinInfoDTO()),
    G_PROCESS_SERVICE_OPTIONS(new JoinInfoDTO()),
    G_UI_ELEMENTS_DATA(new JoinInfoDTO());

    private final JoinInfoDTO value;

    TableRelationInfo(JoinInfoDTO value) {
        this.value = value;
    }

    public JoinInfoDTO getValue() {
        return value;
    }

    public String getName() {
        return this.name();
    }

    public static Map<String, JoinInfoDTO> toMap() {
        Map<String, JoinInfoDTO> map = new HashMap<>();
        for (TableRelationInfo relationship : values()) {
            map.put(relationship.getName(), relationship.getValue());
        }
        return map;
    }
}