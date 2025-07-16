package com.tiptech.tipqaservices.test;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmWhereUsedChangeRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;

import java.util.Arrays;
import java.util.Date;
import java.util.List;

/**
 * Test data builder for DM Where Used functionality.
 * Provides consistent test data creation across all test classes.
 */
public class DmWhereUsedTestDataBuilder {

    private static final String DEFAULT_BUSINESS_UNIT = "TEST_BU";
    private static final String DEFAULT_MODULE_TYPE = "SN";
    private static final String DEFAULT_LOGIN_ID = "test_user";
    private static final String DEFAULT_PLAN_NUMBER = "PLAN_001";
    private static final String DEFAULT_PLAN_REVISION = "A";
    private static final String DEFAULT_OPERATION_CODE = "OP_001";
    private static final String DEFAULT_LINKED = "T";

    /**
     * Creates a basic DmWhereUsed domain object with default values.
     */
    public static DmWhereUsed createBasicDmWhereUsed() {
        return createDmWhereUsed(1L, 12345L, 300L, 1000L, DEFAULT_MODULE_TYPE, DEFAULT_BUSINESS_UNIT);
    }

    /**
     * Creates a DmWhereUsed domain object with specified values.
     */
    public static DmWhereUsed createDmWhereUsed(long pk, long dmsn, long atSn, long attachmentGrp, 
                                                 String moduleType, String businessUnit) {
        DmWhereUsed dmWhereUsed = new DmWhereUsed();
        dmWhereUsed.setDmWhereUsedPk(pk);
        dmWhereUsed.setDmsn(dmsn);
        dmWhereUsed.setAtSn(atSn);
        dmWhereUsed.setAttachmentGrp(attachmentGrp);
        dmWhereUsed.setModuleType(moduleType);
        dmWhereUsed.setBusinessUnit(businessUnit);
        dmWhereUsed.setDateRevised(new Date());
        dmWhereUsed.setRevisedBy(DEFAULT_LOGIN_ID);
        dmWhereUsed.setPlanNumber(DEFAULT_PLAN_NUMBER);
        dmWhereUsed.setPlanRevision(DEFAULT_PLAN_REVISION);
        dmWhereUsed.setOperationCode(DEFAULT_OPERATION_CODE);
        dmWhereUsed.setLinked(DEFAULT_LINKED);
        dmWhereUsed.setOriginatingBusinessUnit(businessUnit);
        return dmWhereUsed;
    }

    /**
     * Creates a list of DmWhereUsed objects for testing.
     */
    public static List<DmWhereUsed> createDmWhereUsedList(int count) {
        return Arrays.asList(
            createDmWhereUsed(1L, 12345L, 300L, 1000L, DEFAULT_MODULE_TYPE, DEFAULT_BUSINESS_UNIT),
            createDmWhereUsed(2L, 12346L, 301L, 1001L, "AM", DEFAULT_BUSINESS_UNIT)
        );
    }

    /**
     * Creates a DmWhereUsedDTO with default values.
     */
    public static DmWhereUsedDTO createBasicDmWhereUsedDTO() {
        DmWhereUsedDTO dto = new DmWhereUsedDTO();
        dto.setDmsn(12345L);
        dto.setAttachmentGrp(1000L);
        dto.setModuleType(DEFAULT_MODULE_TYPE);
        dto.setBusinessUnit(DEFAULT_BUSINESS_UNIT);
        dto.setPlanNumber(DEFAULT_PLAN_NUMBER);
        dto.setPlanRevision(DEFAULT_PLAN_REVISION);
        dto.setOperationCode(DEFAULT_OPERATION_CODE);
        dto.setPrevAttachGrp(0L);
        return dto;
    }

    /**
     * Creates a DmWhereUsedDTO with specified values.
     */
    public static DmWhereUsedDTO createDmWhereUsedDTO(long dmsn, long attachmentGrp, String moduleType, 
                                                       String businessUnit, long prevAttachGrp) {
        DmWhereUsedDTO dto = new DmWhereUsedDTO();
        dto.setDmsn(dmsn);
        dto.setAttachmentGrp(attachmentGrp);
        dto.setModuleType(moduleType);
        dto.setBusinessUnit(businessUnit);
        dto.setPlanNumber(DEFAULT_PLAN_NUMBER);
        dto.setPlanRevision(DEFAULT_PLAN_REVISION);
        dto.setOperationCode(DEFAULT_OPERATION_CODE);
        dto.setPrevAttachGrp(prevAttachGrp);
        return dto;
    }

    /**
     * Creates a DmWhereUsedRequestDTO with default values.
     */
    public static DmWhereUsedRequestDTO createBasicDmWhereUsedRequest() {
        DmWhereUsedRequestDTO request = new DmWhereUsedRequestDTO();
        request.setDmWhereUsedDTOList(Arrays.asList(createBasicDmWhereUsedDTO()));
        return request;
    }

    /**
     * Creates a DmWhereUsedRequestDTO with specified DTOs.
     */
    public static DmWhereUsedRequestDTO createDmWhereUsedRequest(List<DmWhereUsedDTO> dtoList) {
        DmWhereUsedRequestDTO request = new DmWhereUsedRequestDTO();
        request.setDmWhereUsedDTOList(dtoList);
        return request;
    }

    /**
     * Creates a DmWhereUsedResponseDTO with default values.
     */
    public static DmWhereUsedResponseDTO createBasicDmWhereUsedResponse() {
        DmWhereUsedResponseDTO response = new DmWhereUsedResponseDTO();
        response.setDmWhereUsedList(createDmWhereUsedList(2));
        return response;
    }

    /**
     * Creates a DmWhereUsedResponseDTO with specified list.
     */
    public static DmWhereUsedResponseDTO createDmWhereUsedResponse(List<DmWhereUsed> dmWhereUsedList) {
        DmWhereUsedResponseDTO response = new DmWhereUsedResponseDTO();
        response.setDmWhereUsedList(dmWhereUsedList);
        return response;
    }

    /**
     * Creates a DmWhereUsedChangeRequestDTO with default values.
     */
    public static DmWhereUsedChangeRequestDTO createBasicDmWhereUsedChangeRequest() {
        DmWhereUsedChangeRequestDTO request = new DmWhereUsedChangeRequestDTO();
        request.setBusinessUnit(DEFAULT_BUSINESS_UNIT);
        request.setModuleType(DEFAULT_MODULE_TYPE);
        request.setPrevSeqSuppNum("SEQ_001");
        // below fields are not found the DTO
//        request.setPlanNumber(DEFAULT_PLAN_NUMBER);
//        request.setPlanRevision("B");
//        request.setOperationCode("OP_002");
        return request;
    }

    /**
     * Creates a DmWhereUsedChangeRequestDTO with specified values.
     */
    public static DmWhereUsedChangeRequestDTO createDmWhereUsedChangeRequest(String businessUnit, 
                                                                             String moduleType, 
                                                                             String prevSeqSuppNum) {
        DmWhereUsedChangeRequestDTO request = new DmWhereUsedChangeRequestDTO();
        request.setBusinessUnit(businessUnit);
        request.setModuleType(moduleType);
        request.setPrevSeqSuppNum(prevSeqSuppNum);
//        request.setPlanNumber(DEFAULT_PLAN_NUMBER);
//        request.setPlanRevision("B");
//        request.setOperationCode("OP_002");
        return request;
    }

    /**
     * Creates a DmDocumentManagementRequestDTO with default values.
     */
    public static DmDocumentManagementRequestDTO createBasicDmDocumentManagementRequest() {
        DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
        request.setBusinessUnit(DEFAULT_BUSINESS_UNIT);
        request.setDmsn(12345L);
        return request;
    }

    /**
     * Creates a DmDocumentManagementRequestDTO with specified values.
     */
    public static DmDocumentManagementRequestDTO createDmDocumentManagementRequest(String businessUnit, long dmsn) {
        DmDocumentManagementRequestDTO request = new DmDocumentManagementRequestDTO();
        request.setBusinessUnit(businessUnit);
        request.setDmsn(dmsn);
        return request;
    }

    /**
     * Creates an AttachmentResponseDTO with default values.
     */
    public static AttachmentResponseDTO createBasicAttachmentResponseDTO() {
        return createAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf");
    }

    /**
     * Creates an AttachmentResponseDTO with specified values.
     */
    public static AttachmentResponseDTO createAttachmentResponseDTO(long atSn, long atRev, long dmsn, String filename) {
        AttachmentResponseDTO dto = new AttachmentResponseDTO();
        dto.setAtSn(atSn);
        dto.setAtRev(atRev);
        dto.setDmsn(dmsn);
        dto.setFilename(filename);
        dto.setStoreDoc(DEFAULT_LINKED);
        dto.setDmsnBusinessUnit(DEFAULT_BUSINESS_UNIT);
        dto.setBusinessUnit(DEFAULT_BUSINESS_UNIT);
        return dto;
    }

    /**
     * Creates a list of AttachmentResponseDTO objects for testing.
     */
    public static List<AttachmentResponseDTO> createAttachmentResponseDTOList() {
        return Arrays.asList(
            createAttachmentResponseDTO(300L, 1L, 1000L, "DM_TEST_001.pdf"),
            createAttachmentResponseDTO(301L, 2L, 1001L, "DM_TEST_002.pdf")
        );
    }

    /**
     * Creates a DmWhereUsedDTO with attachment removal scenario.
     */
    public static DmWhereUsedDTO createDmWhereUsedDTOWithPrevAttachGrp() {
        DmWhereUsedDTO dto = createBasicDmWhereUsedDTO();
        dto.setPrevAttachGrp(500L);
        return dto;
    }

    /**
     * Creates test data for different module types.
     */
    public static DmWhereUsed createDmWhereUsedForModule(String moduleType) {
        return createDmWhereUsed(1L, 12345L, 300L, 1000L, moduleType, DEFAULT_BUSINESS_UNIT);
    }

    /**
     * Creates test data for different business units.
     */
    public static DmWhereUsed createDmWhereUsedForBusinessUnit(String businessUnit) {
        return createDmWhereUsed(1L, 12345L, 300L, 1000L, DEFAULT_MODULE_TYPE, businessUnit);
    }

    /**
     * Creates test data with specific plan and operation information.
     */
    public static DmWhereUsed createDmWhereUsedWithPlanInfo(String planNumber, String planRevision, String operationCode) {
        DmWhereUsed dmWhereUsed = createBasicDmWhereUsed();
        dmWhereUsed.setPlanNumber(planNumber);
        dmWhereUsed.setPlanRevision(planRevision);
        dmWhereUsed.setOperationCode(operationCode);
        return dmWhereUsed;
    }

    /**
     * Creates test data for edge cases (null/empty values).
     */
    public static DmWhereUsed createDmWhereUsedWithNullValues() {
        DmWhereUsed dmWhereUsed = createBasicDmWhereUsed();
        dmWhereUsed.setPlanNumber(null);
        dmWhereUsed.setPlanRevision(null);
        dmWhereUsed.setOperationCode(null);
        return dmWhereUsed;
    }

    /**
     * Creates test data for large datasets.
     */
    public static List<DmWhereUsed> createLargeDmWhereUsedList(int count) {
        return java.util.stream.IntStream.range(0, count)
            .mapToObj(i -> createDmWhereUsed(
                i + 1L, 
                12345L + i, 
                300L + i, 
                1000L + i, 
                DEFAULT_MODULE_TYPE, 
                DEFAULT_BUSINESS_UNIT))
            .collect(java.util.stream.Collectors.toList());
    }

    // Constants for test data
    public static final class Constants {
        public static final String DEFAULT_BUSINESS_UNIT = DmWhereUsedTestDataBuilder.DEFAULT_BUSINESS_UNIT;
        public static final String DEFAULT_MODULE_TYPE = DmWhereUsedTestDataBuilder.DEFAULT_MODULE_TYPE;
        public static final String DEFAULT_LOGIN_ID = DmWhereUsedTestDataBuilder.DEFAULT_LOGIN_ID;
        public static final String DEFAULT_PLAN_NUMBER = DmWhereUsedTestDataBuilder.DEFAULT_PLAN_NUMBER;
        public static final String DEFAULT_PLAN_REVISION = DmWhereUsedTestDataBuilder.DEFAULT_PLAN_REVISION;
        public static final String DEFAULT_OPERATION_CODE = DmWhereUsedTestDataBuilder.DEFAULT_OPERATION_CODE;
        public static final String DEFAULT_LINKED = DmWhereUsedTestDataBuilder.DEFAULT_LINKED;
    }
}