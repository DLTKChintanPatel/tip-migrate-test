package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum DataSegmentColumns {
    gUiElementsPk(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "G_UI_ELEMENTS_PK")),
    elementId(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ELEMENT_ID")),
    label(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "LABEL")),
    elementType(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ELEMENT_TYPE")),
    attributes(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "ATTRIBUTES")),
    revision(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "REVISION")),
    rStatus(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "R_STATUS")),
    mruCapable(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MRU_CAPABLE")),
    groupName(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "GROUP_NAME")),
    whoModified(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "WHO_MODIFIED")),
    dateModified(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "DATE_MODIFIED")),
    businessUnit(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "BUSINESS_UNIT")),
    appliesToOperation(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_OPERATION")),
    appliesToNC(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_NC")),
    appliesToRI(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_RI")),
    appliesToIP(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_IP")),
    appliesToCH(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CH")),
    appliesToCA(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CA")),
    appliesToAM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_AM")),
    appliesToDM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_DM")),
    appliesToGT(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_GT")),
    appliesToSR(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_SR")),
    dataCaptureLevel(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "DATA_CAPTURE_LEVEL")),
    carryForwardData(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "CARRY_FORWARD_DATA")),
    machineCapable(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_CAPABLE")),
    machineDataRetrievalMethod(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_RETRIEVAL_METHOD")),
    machineDataDeviceId(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_DEVICE_ID")),
    machineDataTestName(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "MACHINE_DATA_TEST_NAME")),
    appliesToAPQ(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_APQ")),
    appliesToRSK(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_RSK")),
    appliesToFME(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_FME")),
    appliesToCM(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_CM")),
    toleranceValidation(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "TOLERANCE_VALIDATION")),
    appliesToFleetManagement(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_FLEET_MANAGEMENT")),
    segmentStyle(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE")),
    segmentStyleFormData(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_FORM_DATA")),
    segmentStyleHours(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_HOURS")),
    segmentStyleUse(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "SEGMENT_STYLE_USE")),
    appliesToSN(Map.of("dbName", "G_UI_ELEMENTS", "columnName1", "APPLIES_TO_SN"));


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