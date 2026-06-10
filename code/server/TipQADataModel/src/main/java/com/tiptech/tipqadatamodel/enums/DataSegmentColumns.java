package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum DataSegmentColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from GUiElements.java domain entity
    guiElementsPk(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "G_UI_ELEMENTS_PK", "dataType", "number")),
    elementId(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ELEMENT_ID", "dataType", "number")),
    label(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "LABEL", "dataType", "string")),
    defaultSegmentLabel(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "DEFAULT_SEGMENT_LABEL", "dataType", "string")),
    elementType(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ELEMENT_TYPE", "dataType", "string")),
    attributes(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ATTRIBUTES", "dataType", "string")),
    revision(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "REVISION", "dataType", "number")),
    rStatus(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "R_STATUS", "dataType", "string")),
    mruCapable(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MRU_CAPABLE", "dataType", "string")),
    groupName(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "GROUP_NAME", "dataType", "string")),
    whoModified(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    dateModified(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    businessUnit(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    appliesToOperation(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_OPERATION", "dataType", "string")),
    appliesToNC(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_NC", "dataType", "string")),
    appliesToRI(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_RI", "dataType", "string")),
    appliesToIP(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_IP", "dataType", "string")),
    appliesToCH(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CH", "dataType", "string")),
    appliesToCA(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CA", "dataType", "string")),
    appliesToAM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_AM", "dataType", "string")),
    appliesToDM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_DM", "dataType", "string")),
    appliesToGT(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_GT", "dataType", "string")),
    appliesToSR(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_SR", "dataType", "string")),
    dataCaptureLevel(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "DATA_CAPTURE_LEVEL", "dataType", "string")),
    carryForwardData(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "CARRY_FORWARD_DATA", "dataType", "string")),
    machineCapable(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_CAPABLE", "dataType", "string")),
    machineDataRetrievalMethod(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_RETRIEVAL_METHOD", "dataType", "string")),
    machineDataDeviceId(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_DEVICE_ID", "dataType", "string")),
    machineDataTestName(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_TEST_NAME", "dataType", "string")),
    appliesToAPQ(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_APQ", "dataType", "string")),
    appliesToRSK(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_RSK", "dataType", "string")),
    appliesToFME(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_FME", "dataType", "string")),
    appliesToCM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CM", "dataType", "string")),
    toleranceValidation(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "TOLERANCE_VALIDATION", "dataType", "string")),
    appliesToFleetManagement(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_FLEET_MANAGEMENT", "dataType", "string")),
    segmentStyle(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE", "dataType", "string")),
    segmentStyleFormData(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_FORM_DATA", "dataType", "string")),
    segmentStyleHours(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_HOURS", "dataType", "string")),
    segmentStyleUse(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_USE", "dataType", "string")),
    appliesToSN(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_SN", "dataType", "string"));


    private Map<String, String> dataSegmentColumnIndicator;

    private DataSegmentColumns(Map<String, String> dataSegmentColumnIndicator) {
        this.dataSegmentColumnIndicator = dataSegmentColumnIndicator;
    }

    public  Map<String, String> getDataSegmentColumnIndicator() {
        return dataSegmentColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (DataSegmentColumns mapper : DataSegmentColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getDataSegmentColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        DataSegmentColumns::getDataSegmentColumnIndicator
                ));
    }
}