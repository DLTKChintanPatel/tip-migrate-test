// LINT_TAG 14D37C3F0F2A47B8D016536DF8FD2EA6DC8B619C043FB1C9A66137D60A3A6535
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.LongNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.ConditionalFormatDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.UiLayoutDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.AmCustomData;
import com.tiptech.tipqadatamodel.domain.ApqCustomData;
import com.tiptech.tipqadatamodel.domain.CaCustomData;
import com.tiptech.tipqadatamodel.domain.ChCustomData;
import com.tiptech.tipqadatamodel.domain.CmCustomData;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.DmCustomData;
import com.tiptech.tipqadatamodel.domain.FmeCustomData;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiElementsRevisions;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GtCustomData;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.domain.IpCustomData;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.OpTimeLapseBatchRel;
import com.tiptech.tipqadatamodel.domain.OperationTimeLapseData;
import com.tiptech.tipqadatamodel.domain.QChoice;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOpGroup;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.domain.RiCustomData;
import com.tiptech.tipqadatamodel.domain.RskCustomData;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecordsHist;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SrCustomData;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.dto.AmCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.AmCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChoicePairDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.GNotificationCreateUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.dto.LayoutViewDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationStepBatchDTO;
import com.tiptech.tipqadatamodel.dto.RiCustomDataGetRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCustomDataGetResponseDTO;
import com.tiptech.tipqadatamodel.dto.SfeBatchRecordsDTO;
import com.tiptech.tipqadatamodel.dto.TcGetLowerRequestDTO;
import com.tiptech.tipqadatamodel.interfaces.CustomData;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AmCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApplyCustomElementChangesToAllBatchInAGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.CaCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.ChCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOperationTimeLapseRequestDTO;
import com.tiptech.tipqaservices.dto.CreateOperationTimeLapseResponseDTO;
import com.tiptech.tipqaservices.dto.CustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementActivationResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementDataDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteReactivateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementDeleteReactivateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetByPkDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataForMultipleStepsRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataForMultipleStepsResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetSaveDataResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementSaveRequestDto;
import com.tiptech.tipqaservices.dto.CustomElementSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementTraceableConfigReqDTO;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.CustomElementsSaveInBatchRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementsSaveInBatchResponseDTO;
import com.tiptech.tipqaservices.dto.DataSegmentAuditTrailDTO;
import com.tiptech.tipqaservices.dto.DeletePieceDataRequestDTO;
import com.tiptech.tipqaservices.dto.DeletePieceDataResponseDTO;
import com.tiptech.tipqaservices.dto.DmCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GUiLayoutDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsInBatchRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsInBatchResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomElementsResponseDTO;
import com.tiptech.tipqaservices.dto.GetGUiAssetSpecDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetGUiAssetSpecDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetOperationTimeLapseRequestDTO;
import com.tiptech.tipqaservices.dto.GtCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GtCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.IpCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.RiCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingOpRequestDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCustomDataCalcRunTimeForSnRequestDTO;
import com.tiptech.tipqaservices.dto.SaveCustomDataCalcRunTimeForSnResponseDTO;
import com.tiptech.tipqaservices.dto.SfeSpcDataEntryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SfeSpcDataEntryUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SnAssetCustomDataSaveDTO;
import com.tiptech.tipqaservices.dto.SnCustDataCalcHistDTO;
import com.tiptech.tipqaservices.dto.SnCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSfeCommCritValidationDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.SrCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.StepCustomElementSaveDataDTO;
import com.tiptech.tipqaservices.dto.TcGetResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseEventAttributesDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigCustomDataRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigCustomDataResponseDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.stringtemplate.v4.ST;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;


@Service(value = "CustomDataCaptureService")
@Scope("singleton")
public class CustomDataCaptureService {

    final static Logger LOGGER = LogManager.getLogger(CustomDataCaptureService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ConditionalFormatDAO conditionalFormatDAO;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SpcService spcService;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private GtToolFamilyDAO gtToolFamilyDAO;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private RoutingCodeService routingCodeService;

    @Autowired
    private UiLayoutDAO uiLayoutDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    public class AttributeClass {

        private int duration;

        public int getDuration() {
            return duration;
        }

        public void setDuration(int duration) {
            this.duration = duration;
        }
    }

    public class FormattingCondition {
        private List<Format> formattingConditions;

        public List<Format> getFormattingConditions() {
            return formattingConditions;
        }

        public void setFormattingConditions(List<Format> formattingConditions) {
            this.formattingConditions = formattingConditions;
        }
    }

    public class Format {
        private String color;
        private String operator;
        private String value;
        private boolean sendNotification;

        public String getColor() {
            return color;
        }

        public String getOperator() {
            return operator;
        }

        public String getValue() {
            return value;
        }

        public boolean isSendNotification() {
            return sendNotification;
        }

        public void setColor(String color) {
            this.color = color;
        }

        public void setOperator(String operator) {
            this.operator = operator;
        }

        public void setValue(String value) {
            this.value = value;
        }

        public void setSendNotification(boolean sendNotification) {
            this.sendNotification = sendNotification;
        }
    }


    public CustomElementActivationResponseDTO getActivationStatus(CustomElementActivationRequestDTO request){
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        response.setCustomRecordDetail(customRecord);
        return response;
    }

    private String buildFieldName(GUiElements elem, String module, String screen) {
        StringBuilder result = new StringBuilder(257);
        String table;
        switch(module) {
            case "NC":
                table = "NC_CUSTOM_DATA";
                break;
            case "CH":
                table = "CH_CUSTOM_DATA";
                break;
            case "SN":
                table = "SN_CUSTOM_DATA";
                break;
            case "CA":
                table = "CA_CUSTOM_DATA";
                break;
            case "AM":
                table = "AM_CUSTOM_DATA";
                break;
            case "DM":
                table = "DM_CUSTOM_DATA";
                break;
            case "GT":
                table = "GT_CUSTOM_DATA";
                break;
            case "IP":
                table = "IP_CUSTOM_DATA";
                break;
            case "RI":
                table = "RI_CUSTOM_DATA";
                break;
            case "SR":
                table = "SR_CUSTOM_DATA";
                break;
            case "APQ":
                table = "APQ_CUSTOM_DATA";
                break;
            case "FME":
                table = "FME_CUSTOM_DATA";
                break;
            case "RSK":
                table = "RSK_CUSTOM_DATA";
                break;
            case "CM":
                table = "CM_CUSTOM_DATA";
                break;
            default:
                table = "SN_CUSTOM_DATA";
                break;
        }
        result.append(table).append(".");
        String field;
        switch(elem.getElementType()) {
            case "input":
            case "checkbox":
            case "dropdown":
            case "radiogroup":
                field = "TEXT_VALUE";
                break;
            case "number":
                field = "NUMBER_VALUE";
                break;
            case "datetime":
            case "date":
                field = "DATE_VALUE";
                break;
            default:
                return null;
        }
        result.append(field).append(".");
        result.append(Long.toString(elem.getElementId())).append(".");
        result.append(screen);
        return result.toString();
    }

    private List<ChoicePairDTO> getOptionList(GUiElements elem) throws Exception {
        List<ChoicePairDTO> res = new ArrayList<>();
        Clob catt = elem.getAttributes();
        String atts = "";
        if(catt != null) {
            atts = elem.getAttributes().getSubString(1, (int) elem.getAttributes().length());
        }
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode node = objectMapper.readTree(atts);
        JsonNode listNode = node.get("dropdownselection");
        if(listNode == null) {
            listNode = node.get("radioGroupOptions");
        }
        if(listNode != null && listNode.isArray()) {
            for( JsonNode onode : listNode ) {
                ChoicePairDTO dto = new ChoicePairDTO();
                dto.setValue(onode.textValue());
                dto.setDisplayKey(onode.textValue());
                res.add(dto);
            }
        }
        return res;
    }

    private QOpGroup getQOpGroup(Session session, GUiElements elem) throws Throwable {
        String name;
        boolean isCustom = false;
        boolean isMultiChoice = false;
        boolean isAllowBlankSearch = false;
        switch(elem.getElementType()) {
            case "input":
                name = "text";
                break;
            case "checkbox":
                name = "tfOnly";
                break;
            case "dropdown":
            case "radiogroup":
                name = "CDE" + Long.toString(elem.getElementId());
                isCustom = true;
                isMultiChoice = true;
                isAllowBlankSearch = true;
                break;
            case "number":
                name = "number";
                break;
            case "datetime":
            case "date":
                name = "date";
                break;
            default:
                return null;
        }
        QOpGroup opGroup = queryDAO.getOpGroup ( session, name );
        LOGGER.debug("The QOpGroup retrieved is : "+ opGroup);
        if(opGroup == null && isCustom) {
            List<ChoicePairDTO> options = getOptionList(elem);
            opGroup = queryService.addOpGroup(session, name, options, isMultiChoice, isAllowBlankSearch);
        }

        return opGroup;
    }

    private QTypeFields getTypeField(Session session, String qType, QField field, QOpGroup opGroup) throws Exception {
        QTypeFields typeField = queryDAO.getTypeField(session, qType, field.getId());
        LOGGER.debug("The typeField retrieved is : "+ typeField);
        if (typeField == null) {
            int order = queryDAO.getMaxTypeFieldOrder(session, qType);
            order += 1;
            typeField = new QTypeFields();
            typeField.setqFieldId(field.getId());
            typeField.setqType(qType);
            typeField.setGroupingKey("CUSTOM_GROUP");
            typeField.setqOpGroupName(opGroup.getName());
            typeField.setqOrder(order);
            LOGGER.debug("The new QTypeField to be saved is : "+ typeField);
            queryDAO.saveTypeField(session, typeField, true);
            session.flush();
        }
        return typeField;
    }

    private void updateQueryBuilder(Session session, long elementID, String module, String screenName, Long maxRev) throws Throwable {
        GUiElements elem;
        if(maxRev != null) {
            elem = customElementDao.getGUiElementOfSpecificRevision(elementID, maxRev);
        } else {
            elem = customElementDao.getUiElementByElementId(elementID);
        }

        LOGGER.debug("The element retrieved for the session is : "+ elem);

        String fieldName = buildFieldName(elem, module, screenName);
        LOGGER.debug("The field name built is : "+ fieldName);
        if(fieldName == null) {
            // not a queryable field, nothing to do
            return;
        }
        QField field = queryDAO.getCustomField ( session, fieldName );
        LOGGER.debug("The QField retrieved is : "+ field);
        if(field == null) {
            String displayKey = elem.getLabel() + ("shopData".equals(screenName) ? "" : "-" + screenName);
            if(displayKey.length() > 50) {
                displayKey = displayKey.substring(0, 50);
            }
            long newId = zGlobalIdDAO.getNextId("CUSTOM_QUERY_FIELD");
            field = new QField();
            field.setId(newId);
            field.setDbField(fieldName);
            field.setDisplayKey(displayKey);
            LOGGER.debug("The QField to be saved is : "+ field);
            queryDAO.saveField(session, field, true);
        }

        QOpGroup opGroup = getQOpGroup(session, elem);
        session.flush();
        // check choice items
        List<QOperation> opList = queryDAO.getQueryOperations(session, opGroup.getName());
        LOGGER.debug("The list of query operations retrieved is : "+ opList.toString());
        String opId = null;
        for(QOperation op : opList) {
            if(op.getValueType().startsWith("choice") ) {
                opId = op.getId();
                break;
            }
        }
        // add any missing choices
        if(StringUtils.isNotEmpty(opId)) {
            List<QChoice> cList = queryDAO.getOperationChoices(session, opId);
            LOGGER.debug("The list of operation choices retrieved is : "+ cList.toString());
            List<String> choiceVals = new ArrayList<>();
            for(QChoice choiceDto : cList) {
                //remove inconsistent leading or trailing whitespaces(causing constraint violation in db)
                choiceVals.add(choiceDto.getqValue().trim());
            }
            List<ChoicePairDTO> options = getOptionList(elem);
            short order = 0;
            if(!cList.isEmpty()) {
                order = cList.get(cList.size() - 1).getqOrder();
            }
            for(ChoicePairDTO dto : options) {
                if(choiceVals.contains(dto.getValue().trim())) {
                    continue;
                }
                QChoice newChoice = new QChoice();
                newChoice.setOpId(opId);
                newChoice.setqValue(dto.getValue().trim().length() > 0 ? dto.getValue().trim() : dto.getValue());
                newChoice.setDisplayKey(dto.getDisplayKey());
                order++;
                newChoice.setqOrder(order);
                LOGGER.debug("The new QChoice" + order +" to be saved is : "+ newChoice);
                queryDAO.saveChoice(newChoice, true, session);
            }
        }

        String qType;
        if("T".equals(elem.getAppliesToOperation()) && "SN".equals(module)) {
            qType = "SFE_WO";
            getTypeField(session, qType, field, opGroup);
            qType = "SFE_TI";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToNC()) && "NC".equals(module)) {
            qType = "NC";
            getTypeField(session, qType, field, opGroup);
        }

         if("T".equals(elem.getAppliesToCA()) && "CA".equals(module)) {
            qType = "CA";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToCH()) && "CH".equals(module)) {
            qType = "CH";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToAM()) && "AM".equals(module)) {
            qType = "AM";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToIP()) && "IP".equals(module)) {
            qType = "IP";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToRI()) && "RI".equals(module)) {
            qType = "RI";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToSR()) && "SR".equals(module)) {
            qType = "SM";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToAPQ()) && "APQ".equals(module)) {
            qType = "APQ";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToFME()) && "FME".equals(module)) {
            qType = "FME";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToDM()) && "DM".equals(module)) {
            qType = "DM";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToGT()) && "GT".equals(module)) {
            qType = "GT_MS";
            getTypeField(session, qType, field, opGroup);
            qType = "GT_PR";
            getTypeField(session, qType, field, opGroup);
            qType = "GT_AT";
            getTypeField(session, qType, field, opGroup);
        }

        if("T".equals(elem.getAppliesToCM()) && "CM".equals(module)) {
            qType = "CM";
            getTypeField(session, qType, field, opGroup);
        }
        if ("T".equals(elem.getAppliesToCM()) && "RSK".equals(module)) {
            qType = "RSK";
            getTypeField(session, qType, field, opGroup);
        }
    }

    public CustomElementActivationResponseDTO updateRecordsToElementsRelation(EnableCustomDataCaptureRequestDTO request) throws Throwable {
        CustomElementActivationResponseDTO response = new CustomElementActivationResponseDTO();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            Date currentDate = utilDAO.getCurrentUTCDate();

            GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(session, request.getModuleFk(), request.getModuleRev(), request.getModuleName());
            LOGGER.debug("The last custom record is : "+ customRecord);

            GUiCustomRecords originalCustomRecord = new GUiCustomRecords();

            boolean canHaveElementInOtherScreen = false;
            long newRev = 0;
            GUiCustomRecords customRecordToSave = new GUiCustomRecords();
            if(customRecord == null) {
                //If GUiCustomRecords for most recent version of operation code not found, check for maximum of old revision
                GUiCustomRecords lastMaxVersioned = customElementDao.getMaxVersionedCustomRecord(session, request.getModuleFk(), request.getModuleRev(), request.getModuleName());
                LOGGER.debug("The last max versioned record is : "+ lastMaxVersioned);
                //customRecord = new GUiCustomRecords();
                if(lastMaxVersioned != null) {
                    canHaveElementInOtherScreen = true;
                    BeanUtils.copyProperties(lastMaxVersioned, originalCustomRecord);
                    newRev = (lastMaxVersioned.getRevision() + 1);
                } else {
                    this.initNewCustomRecord(originalCustomRecord, request.getModuleName(), request.getModuleFk(), request.getModuleRev());
                    newRev = 1;
                }
            } else {
                canHaveElementInOtherScreen = true;
                BeanUtils.copyProperties(customRecord, originalCustomRecord);
                newRev = (customRecord.getRevision() + 1);
            }

            //Do not updateRelation existing record. Always create new record with updated revision
            String[] propertiesToIgnore = {"GUiCustomRecordsPk", "revision"};
            PropertyHelper.copyProperties(originalCustomRecord, customRecordToSave, propertiesToIgnore);
            customRecordToSave.setRevision(newRev);
            customRecordToSave.setModuleRev(request.getModuleRev());
            customRecordToSave.setRStatus("A");
            customRecordToSave.setEnableCustomDataCapture(request.isEnableDataCapture() ? "T" : "F");
            customRecordToSave.setPrintLabel(request.getPrintLabel());
            customRecordToSave.setLabelHeader(request.getLabelHeader());
            customRecordToSave.setWhoModified(request.getLoginId());
            customRecordToSave.setDateModified(currentDate);
            LOGGER.debug("The custom record to save is : "+ customRecordToSave);
            //This block only applies to only if we have elements grouped by screen name such as NC (eventually CA, AM)
            //This code doesn't  apply to operation code since elements are not grouped by screen name there.
            List<CustomElementDTO> elementInOtherScreen = new ArrayList<>();
            if(canHaveElementInOtherScreen && !StringHelper.isNullorEmpty(request.getScreenName()) && !"shopData".equals(request.getScreenName())) {
                CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                customElementRequest.setModuleFk(originalCustomRecord.getModuleFk());
                customElementRequest.setModuleRev(originalCustomRecord.getModuleRev());
                customElementRequest.setModuleName(request.getModuleName());
                //Get all elements regardless of screen name
                CustomElementGetResponseDTO customElementsForForOtherScreen = this.getElementsByCustomRecord(session, customElementRequest);
                LOGGER.debug("The custom elements for other screen is : "+ customElementsForForOtherScreen);
                //Remove those which are cureenly in opened screen where user is adding/removing elements
                for(Iterator<CustomElementDTO> iterator = customElementsForForOtherScreen.getElements().iterator(); iterator.hasNext();) {
                    CustomElementDTO oldElement = iterator.next();
                    if(!StringHelper.isNullorEmpty(oldElement.getScreenName()) && oldElement.getScreenName().equals(request.getScreenName())) {
                        iterator.remove();
                    }
                }
                elementInOtherScreen = customElementsForForOtherScreen.getElements();
            }
            LOGGER.debug("The custom elements in other screen is : "+ elementInOtherScreen);
            LOGGER.debug(customRecordToSave.getModuleFk() + ":" + customRecordToSave.getModuleName() + ":" +
                    customRecordToSave.getModuleRev() + ":" + customRecordToSave.getRevision());
            boolean success = customElementDao.createOrUpdateCustomRecord(session, customRecordToSave);
            session.flush();
            //updateRelation the relation table
            if(success) {
                //This array is use to determine whether we need to save revision in GUiRecordsToElemets table or not.
                String[] modulesToSaveRevision = {"SN", "SNS", "IPS", "IPC", "RIS", "RIC"};
                response.setCustomRecordDetail(customRecordToSave);

                GUiRecordsToElements operationToCustomRecordRelation = null;
                for(ElementSpecificDataDTO specData : request.getElementSpecData()) {
                    long elmentId = specData.getElementId();
                    Long maxRev = Arrays.stream(modulesToSaveRevision).anyMatch(request.getModuleName()::equals) ? customElementDao.getUiElementByElementId(elmentId).getRevision() : null;
                    operationToCustomRecordRelation = new GUiRecordsToElements(customRecordToSave.getGUiCustomRecordsPk(), elmentId, specData.getIsRequired(), specData.getIsLocked(), specData.getCanFlowOver(), request.getScreenName(), maxRev);
                    operationToCustomRecordRelation.setCanPrint(specData.getCanPrint());
                    customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);

                    LOGGER.debug("The operation to custom record relation is : "+ operationToCustomRecordRelation);

                    if ("T".equals(customRecordToSave.getEnableCustomDataCapture())) {
                        // This call adds the pieces to the query builder tables to make the item searchable
                        this.updateQueryBuilder(session, elmentId, request.getModuleName(), request.getScreenName(), maxRev);
                    }

                    if (specData.getRecordAssetGroupsGrid() != null && !specData.getRecordAssetGroupsGrid().isEmpty()) {
                        for (int i = 0; i < specData.getRecordAssetGroupsGrid().size(); i++) {
                            GUiAssetSpecData oldGUiAssetSpecData = specData.getRecordAssetGroupsGrid().get(i);
                            GUiAssetSpecData gUiAssetSpecData = new GUiAssetSpecData();
                            BeanUtils.copyProperties(oldGUiAssetSpecData, gUiAssetSpecData);
                            gUiAssetSpecData.setGUiCustomRecordsPk(customRecordToSave.getGUiCustomRecordsPk());
                            gUiAssetSpecData.setWhoModified(userInfo.getLoginId());
                            gUiAssetSpecData.setDateModified(currentDate);
                            customElementDao.createOrUpdateGUiAssetSpecData(session, gUiAssetSpecData);
                        }
                    }
                }
                //Copy the elements of other screen in relation table with updated GUiRecordsToElements revision
                for(CustomElementDTO element : elementInOtherScreen) {
                    Long maxRev = Arrays.stream(modulesToSaveRevision).anyMatch(request.getModuleName()::equals) ? customElementDao.getUiElementByElementId(element.getElementId()).getRevision() : null;
                    
                    // Check if this elementId was updated in the request - apply the updated canFlowOver within this AM Type
                    String canFlowOverValue = element.getCanFlowOver(); // Default to existing value from same AM Type
                    for(ElementSpecificDataDTO specData : request.getElementSpecData()) {
                        if(specData.getElementId() == element.getElementId()) {
                            // Same elementId was updated - propagate the NEW canFlowOver value to other screens within this AM Type ONLY
                            canFlowOverValue = specData.getCanFlowOver();
                            LOGGER.debug("Applying updated canFlowOver='{}' to elementId={} on screen='{}' within AM Type moduleFk={} moduleRev={}", 
                                        canFlowOverValue, element.getElementId(), element.getScreenName(), 
                                        customRecordToSave.getModuleFk(), customRecordToSave.getModuleRev());
                            break;
                        }
                    }
                    
                    operationToCustomRecordRelation = new GUiRecordsToElements(customRecordToSave.getGUiCustomRecordsPk(), element.getElementId(), element.getIsRequired(), element.getIsLocked(), canFlowOverValue, element.getScreenName(),maxRev);
                    LOGGER.debug("The operation to custom record relation copied is : "+ operationToCustomRecordRelation);
                    customElementDao.updateRecordsToElementsRelation(session, operationToCustomRecordRelation);
                }

                //Update Operation code revision
                if(customRecordToSave.getModuleName().equals("SN")) {
                    OperationCodeQueryRequestDTO operationCodeRequest = new OperationCodeQueryRequestDTO();
                    operationCodeRequest.setGOperationPk(customRecordToSave.getModuleFk());
                    List<String> businessUnits = businessUnitService.getBusinessUnitList(session, request.getBusinessUnit());
                    List<GOperation> oplist = operationDAO.getOperationCodeQueryResult(session, operationCodeRequest, businessUnits).getOperationCodeList();
                    if(oplist.size() > 0){
                        GOperation operation = oplist.get(0);
                        List<OpCritRequiredTools> results = operationDAO.getOpCriteriaReqToolList(operation.getOperationCode(),
                                operation.getRevision(), operation.getBusinessUnit());
                        operation.setRevision(operation.getRevision() + 1);
                        operation.setDateModified(currentDate);
                        operation.setWhoModified(request.getLoginId());
                        operationDAO.updateOperationCode(session, operation, results);
                        response.setOperationRecord(operation);
                        response.setOperationUpdated(Boolean.TRUE);
                    }
                }
            }
            //Need to insert new relation records for every G_UI_COSTOM_RECORDS insertion, else associated elements to current operation will be lost
            tx.commit();
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return response;
    }

    public CustomElementGetResponseDTO getElementsByCustomRecord(CustomElementGetRequestDTO request) throws SQLException {
        return getElementsByCustomRecord(null, request);
    }

    public GetCustomElementsInBatchResponseDTO getCustomElementsInBatch(GetCustomElementsInBatchRequestDTO request) throws SQLException {
        GetCustomElementsInBatchResponseDTO response = new GetCustomElementsInBatchResponseDTO();
        List<CustomElementGetResponseDTO> responseDTOS = new ArrayList<>();
        List<CustomElementGetRequestDTO> requestDTOS = request.getRequestDTOs();
        if(requestDTOS != null && requestDTOS.size() > 0) {
            for(CustomElementGetRequestDTO req: requestDTOS) {
                CustomElementGetResponseDTO res = getElementsByCustomRecord(null, req);
                responseDTOS.add(res);
            }
        }
        response.setResponseDTOList(responseDTOS);
        return response;
    }

    public CustomElementGetResponseDTO getElementsByCustomRecord(Session session, CustomElementGetRequestDTO request) throws SQLException {
        CustomElementGetResponseDTO response = new CustomElementGetResponseDTO();
        GUiCustomRecords latestCustomRecord = null;
        if (session != null) {
            latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(session, request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        } else {
            latestCustomRecord = customElementDao.getMaxVersionedCustomRecord(request.getModuleFk(), request.getModuleRev(), request.getModuleName());
        }
        //Get all elements within module type
        List<GUiRecordsToElements> recordsToElementsRel = new ArrayList<>();
        if(latestCustomRecord != null) {
            if(session != null) {
                recordsToElementsRel = customElementDao.getElementsByCustomRecord(session, latestCustomRecord.getGUiCustomRecordsPk(), request.getScreenName());
            } else {
                recordsToElementsRel = customElementDao.getElementsByCustomRecord(latestCustomRecord.getGUiCustomRecordsPk(), request.getScreenName());
            }
        }
        List<GUiRecordsToElements> recordsToElements = new ArrayList();
        recordsToElements.addAll(recordsToElementsRel);
        //If revision exists in relation record, fetch that particular revision
        List<GUiRecordsToElements> emptyRevisionedRel = new ArrayList();
        List<GUiElements> uiElementsWithRevisions = new ArrayList();
        if(recordsToElementsRel != null && recordsToElementsRel.size() > 0) {
            for(GUiRecordsToElements relationRecord : recordsToElementsRel) {
                if(relationRecord.getgUiElementsRevision() != null){
                    GUiElements uiElement = customElementDao.getGUiElementOfSpecificRevision(session, relationRecord.getGUiElementsPk(),
                            relationRecord.getgUiElementsRevision());
                    uiElementsWithRevisions.add(uiElement);
                } else {
                    emptyRevisionedRel.add(relationRecord);
                }
            }
            if(uiElementsWithRevisions != null && uiElementsWithRevisions.size() > 0){
                recordsToElementsRel.clear();
                if(emptyRevisionedRel != null && emptyRevisionedRel.size() > 0) {
                    recordsToElementsRel.addAll(emptyRevisionedRel);
                }
            }
        }

        Set<Long> allElementIds = (recordsToElementsRel != null && recordsToElementsRel.size() > 0) ?
                recordsToElementsRel.stream().map(GUiRecordsToElements::getGUiElementsPk).collect(Collectors.toSet())
                : Collections.<Long>emptySet();
        List<GUiElements> uiElements = new ArrayList<>();
        if(!allElementIds.isEmpty()) {
            //Get element revision associated to document. e.g. Locked elements revison when NC was created
            List<GUiElementsRevisions> elementsSavedRevisionList = new ArrayList();
            if(request.getModuleSn() != 0 && !StringHelper.isNullorEmpty(request.getBusinessUnit())) {
                if(session != null) {
                    elementsSavedRevisionList = customElementDao.getAllElementsPkByModuleSn(session, request.getModuleSn(), request.getBusinessUnit(), request.getModuleName());
                } else {
                    elementsSavedRevisionList = customElementDao.getAllElementsPkByModuleSn(request.getModuleSn(), request.getBusinessUnit(), request.getModuleName());
                }
            }
            List<Long> elementPkList = elementsSavedRevisionList.stream().map(GUiElementsRevisions::getElementPk).collect(Collectors.toList());
            List<Long> revisionedElementIdList = elementsSavedRevisionList.stream().map(GUiElementsRevisions::getElementId).collect(Collectors.toList());
            if(elementPkList.isEmpty()) {
                //If locked revision doesn't exist then get element with latest revision
                if(session != null) {
                    uiElements = customElementDao.getLatestElementsByIds(session, allElementIds);
                } else {
                    uiElements = customElementDao.getLatestElementsByIds(allElementIds);
                }
            } else {
                //If locked revision exist then get element at that revision
                if(session != null) {
                    uiElements = customElementDao.getAllElementsByPk(session, elementPkList);
                } else {
                    uiElements = customElementDao.getAllElementsByPk(elementPkList);
                }

                //Remove all the elements from allElementIds which are already save by revision
                //This occurs only if there is existing CA record with custom elements, and we migration legacy popup into that CA
                allElementIds.removeAll(revisionedElementIdList);
                if(!allElementIds.isEmpty()) {
                    List<GUiElements> unRevisionedElements = new ArrayList<>();
                    if(session != null) {
                        unRevisionedElements = customElementDao.getLatestElementsByIds(session, allElementIds);
                    } else {
                        unRevisionedElements = customElementDao.getLatestElementsByIds(allElementIds);
                    }
                    if(!unRevisionedElements.isEmpty()) {
                        uiElements.addAll(unRevisionedElements);
                    }
                }
            }
        }
        uiElements.addAll(uiElementsWithRevisions);
        Map<Long, GUiElements> elementsMap = new HashMap<>();
        for(GUiElements gUiElement : uiElements) {
            if (gUiElement != null) {
                elementsMap.put(gUiElement.getElementId(), gUiElement);
            }
        }
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiRecordsToElements recordToElementRel : recordsToElements){
            GUiElements element = elementsMap.get(recordToElementRel.getGUiElementsPk());
            if (element != null) { //36939 - This can happen if someone delete the data segment which is being used in operation
                CustomElementDTO customElement = new CustomElementDTO();
                String[] propertiesToIgnore = {"attributes"};
                PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
                if(element.getAttributes() != null){
                    Clob clobObject = element.getAttributes();
                    String clobString = clobObject.getSubString(1, (int) clobObject.length());
                    customElement.setAttributes(clobString);
                }
                customElement.setIsRequired(recordToElementRel.getIsRequired());
                customElement.setIsLocked(recordToElementRel.getIsLocked());
                customElement.setCanFlowOver(recordToElementRel.getCanFlowOver());
                customElement.setScreenName(recordToElementRel.getScreenName());
                customElement.setCanPrint(!isNull(recordToElementRel.getCanPrint()) && recordToElementRel.getCanPrint().equals("T"));
                customElementsDto.add(customElement);
            }
        }
        response.setgUiRecordsToElements(recordsToElements);
        response.setElements(customElementsDto);
        response.setCustomRecordDetail(latestCustomRecord);
        return response;
    }

    public CustomElementCreateResponseDTO copyElementsToNewRecord(List<CustomElementDTO> oldElements, long moduleFk, long moduleRev, String moduleName, String loginId, String enableCustomDataCapture) throws SQLException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        GUiCustomRecords customRecord = customElementDao.getLatestCustomRecord(moduleFk, moduleRev, moduleName);
        if(customRecord == null){
            //create one
            customRecord = new GUiCustomRecords();
            this.initNewCustomRecord(customRecord, moduleName, moduleFk, moduleRev);
            customRecord.setWhoModified(loginId);
            customRecord.setEnableCustomDataCapture(enableCustomDataCapture);
            customRecord.setDateModified(dateUtils.getCurrentUTCDate());
            boolean success = customElementDao.createOrUpdateCustomRecord(customRecord);
            //Copy custom_records to elements relations
            if(success){
                // Since GUiRecordsToElements Element PK is actually Element ID; for reference see: getElementsByCustomRecord funciton in this class
                for(CustomElementDTO elementDto : oldElements){
                    GUiRecordsToElements elementProp = new GUiRecordsToElements();
                    elementProp.setIsRequired(elementDto.getIsRequired());
                    elementProp.setScreenName(elementDto.getScreenName());
                    long elmentPk = elementDto.getElementId();
                    long maxRev = customElementDao.getUiElementByElementId(elmentPk).getRevision();
                    GUiRecordsToElements operationToCustomRecordRelation = new GUiRecordsToElements(customRecord.getGUiCustomRecordsPk(), elmentPk, elementDto.getIsRequired(), elementDto.getIsLocked(), elementDto.getCanFlowOver(), elementDto.getScreenName(), maxRev);
                    customElementDao.updateRecordsToElementsRelation(operationToCustomRecordRelation);
                }
            }
        }
        //Else is not possible since we are creating new operation code
        return response;
    }

    @Transactional
    public void saveElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException {
        Session session = sessionFactory.getCurrentSession();
        saveElement(session, request, response);
    }

    public void saveElement(Session session, CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException {
        if(request.getGUiElementsPk() == 0){//Create
            List <String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
            List<GUiElements> customElements = customElementDao.findCustomElements(
                    session,
                    request.getLabel(),
                    null,
                    businessUnits,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    false,
                    null,
                    null,
                    null,
                    null);

            if(!customElements.isEmpty()) {
                response.setMessage("DUPLICATE_ACTIVE_INACTIVE_DATA_SEGMENT_ALREADY_EXIST");
            } else {
                this.createNewElement(session, request, response);
            }
        }else{//Update
            this.updateElement(session, request, response);
        }
    }

    @Transactional
    public SfeSpcDataEntryUpdateResponseDTO updateSaveSfeSpcDataEntry(SfeSpcDataEntryUpdateRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        SfeSpcDataEntryUpdateResponseDTO response = new SfeSpcDataEntryUpdateResponseDTO();
        SpcSfeCommCritValidationDTO validationReq = new SpcSfeCommCritValidationDTO();
        BeanUtils.copyProperties(req, validationReq);
        BaseDTO validationResponse = spcService.validateSfeCommCrit(session, validationReq, req.isIsNew());
        if(!isNull(validationResponse.getMessage())) {
            BeanUtils.copyProperties(validationResponse, response);
            return response;
        }
        CustomElementCreateRequestDTO customElementCreateReq = new CustomElementCreateRequestDTO();
        CustomElementCreateResponseDTO customElementCreateResponse = new CustomElementCreateResponseDTO();
        BeanUtils.copyProperties(req, customElementCreateReq);
        customElementCreateReq.setNonUpdateRevision(false);
        saveElement(customElementCreateReq, customElementCreateResponse);
        if(!isNull(customElementCreateResponse.getMessage())) {
            BeanUtils.copyProperties(customElementCreateResponse, response);
            return response;
        }
        SpcSfeCommCritUpdateRequestDTO insertReq = new SpcSfeCommCritUpdateRequestDTO();
        BeanUtils.copyProperties(req, insertReq);
        SpcSfeCommCritUpdateResponseDTO insertResponse = spcService.updateSaveSfeSpcComCriteria(session, insertReq);
        if(!isNull(insertResponse.getMessage())) {
            BeanUtils.copyProperties(insertResponse, response);
            return response;
        }
        ObjectMapper mapper = new ObjectMapper();
        ObjectNode root = (ObjectNode)mapper.readTree(req.getAttributes());
        root.set("spcCritSn", new LongNode(insertResponse.getCritSn()));
        customElementCreateReq = new CustomElementCreateRequestDTO();
        BeanUtils.copyProperties(customElementCreateResponse.getElement(), customElementCreateReq);
        customElementCreateResponse = new CustomElementCreateResponseDTO();
        customElementCreateReq.setAttributes(root.toString());
        customElementCreateReq.setLoginId(req.getLoginId());
        customElementCreateReq.setNonUpdateRevision(true);
        if(customElementCreateReq.getGUiElementsPk() == 0) {
            List<GUiElements> customElements = customElementDao.findCustomElements(
                    session, customElementCreateReq.getLabel(), customElementCreateReq.getElementType(),
                    customElementCreateReq.getBusinessUnit(), customElementCreateReq.getAppliesToOperation(),
                    customElementCreateReq.getAppliesToNC(), customElementCreateReq.getAppliesToRI(),
                    customElementCreateReq.getAppliesToIP(), customElementCreateReq.getAppliesToCH(),
                     customElementCreateReq.getAppliesToCA(), customElementCreateReq.getAppliesToAM(), customElementCreateReq.getAppliesToDM(), customElementCreateReq.getAppliesToGT(), customElementCreateReq.getAppliesToSR(), customElementCreateReq.getAppliesToAPQ(),customElementCreateReq.getAppliesToRSK(), customElementCreateReq.getAppliesToFME(), customElementCreateReq.getAppliesToCM(), customElementCreateReq.getAppliesToSN(), customElementCreateReq.getAppliesToFleetManagement(), customElementCreateReq.getDataCaptureLevel(), false, null, null, null);
            if(customElements.size() > 0) {
                customElementCreateReq.setGUiElementsPk(customElements.get(0).getGUiElementsPk());
                customElementCreateReq.setRevision(customElements.get(0).getRevision());
                customElementCreateReq.setElementId(customElements.get(0).getElementId());
            }
        }
        saveElement(customElementCreateReq, customElementCreateResponse);
        BeanUtils.copyProperties(customElementCreateResponse, response);
        return response;
    }

    //For ShopData
    public CustomElementGetSaveDataResponseDTO getSnCustomElementsData(CustomElementGetSaveDataRequestDTO request) throws SQLException{
        CustomElementGetSaveDataResponseDTO response = new CustomElementGetSaveDataResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<SnCustomData> savedData = customElementDao.getSnCustomElementsData(request.getModuleSn(), request.getSnTransHistSn(), elementIdList, request.getBusinessUnit(), request.getScreenName(), request.getrStatus());
            List<SnAssetCustomData> availableRecordAssetData = getAssetCustomDataIfAvailable(elementIdList, savedData);
            if(availableRecordAssetData != null && !availableRecordAssetData.isEmpty()) {
                response.setAssetCustomData(availableRecordAssetData);
            }
            response.setCustomElementsData(savedData);
        }
        return response;
    }


    public CustomElementGetSaveDataResponseDTO getSnCustomElementsDataForAllRevision(CustomElementGetSaveDataRequestDTO request) throws SQLException{
        CustomElementGetSaveDataResponseDTO response = new CustomElementGetSaveDataResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<SnCustomData> savedData = customElementDao.getSnCustomElementsDataForAllRevision(request.getModuleSn(), request.getSnTransHistSn(), elementIdList, request.getBusinessUnit(), request.getScreenName());
            response.setCustomElementsData(savedData);
        }
        return response;
    }


    public CustomElementGetSaveDataResponseDTO getSnCustomElementsDataAll(CustomElementGetSaveDataRequestDTO request) throws SQLException{
        CustomElementGetSaveDataResponseDTO response = new CustomElementGetSaveDataResponseDTO();
        List<Long> elementIdList = request.getElementId();
        List<SnCustomData> savedData = customElementDao.getSnCustomElementsDataAll(request.getModuleSn(), request.getSnTransHistSn(), elementIdList, request.getBusinessUnit(), null, request.getrStatus());
        List<SnAssetCustomData> availableRecordAssetData = getAssetCustomDataIfAvailable(elementIdList, savedData);
        if(availableRecordAssetData != null && !availableRecordAssetData.isEmpty()) {
            response.setAssetCustomData(availableRecordAssetData);
        }
        response.setCustomElementsData(savedData);
        return response;
    }

    private List<SnAssetCustomData> getAssetCustomDataIfAvailable(List<Long> elementIdList, List<SnCustomData> snCustomData) {
        List<SnAssetCustomData> snAssetCustomData = new ArrayList<>();
        if(elementIdList != null && !elementIdList.isEmpty() && snCustomData != null && !snCustomData.isEmpty()) {
            Set<Long> elementIdSet = new HashSet<Long>();
            for(Long elementId: elementIdList) {
                elementIdSet.add(elementId);
            }
            List<GUiElements> elementsList = customElementDao.getLatestElementsByIds(elementIdSet);
            List<Long> recordAssetElementIds = elementsList.stream().filter(record -> "recordAsset".equals(record.getElementType())).collect(Collectors.toList())
                    .stream().map(record -> record.getElementId()).collect(Collectors.toList());
            if(!recordAssetElementIds.isEmpty()) {
                List<Long> recordAssetCustomPks = snCustomData.stream().filter(record -> recordAssetElementIds.contains(record.getElementId())).collect(Collectors.toList())
                        .stream().map(record -> record.getSnCustomDataPk()).collect(Collectors.toList());
                if(!recordAssetCustomPks.isEmpty()) {
                    snAssetCustomData = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPkList(recordAssetCustomPks);
                }
            }
        }
        return snAssetCustomData;
    }

    //For NC
    public NcCustomDataGetResponseDTO getNcCustomElementsData(NcCustomDataGetRequestDTO request) throws SQLException{
        NcCustomDataGetResponseDTO response = new NcCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<NcCustomData> savedData = customElementDao.getNcCustomElementsData(request.getNcsn(), request.getNcLetter(), request.getNcLine(), request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public ChCustomDataGetResponseDTO getChCustomElementsData(ChCustomDataGetRequestDTO request) throws SQLException{
        ChCustomDataGetResponseDTO response = new ChCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<ChCustomData> savedData = customElementDao.getChCustomElementsData(request.getChsn(), request.getChLetter(), request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public AmCustomDataGetResponseDTO getAmCustomElementsData(AmCustomDataGetRequestDTO request) throws SQLException{
        AmCustomDataGetResponseDTO response = new AmCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<AmCustomData> savedData = customElementDao.getAmCustomElementsData(request.getAmsn(), request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public DmCustomDataGetResponseDTO getDmCustomElementsData(DmCustomDataGetRequestDTO request) throws SQLException{
        DmCustomDataGetResponseDTO response = new DmCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<DmCustomData> savedData = customElementDao.getDmCustomElementsData(request.getDmsn(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public GtCustomDataGetResponseDTO getGtCustomElementsData(GtCustomDataGetRequestDTO request) throws SQLException{
        GtCustomDataGetResponseDTO response = new GtCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<GtCustomData> savedData = customElementDao.getGtCustomElementsData(request.getToolNum(), elementIdList, request.getBusinessUnit(), request.getScreenName());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public IpCustomDataGetResponseDTO getIpCustomElementsData(IpCustomDataGetRequestDTO request) throws SQLException{
        IpCustomDataGetResponseDTO response = new IpCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<IpCustomData> savedData = customElementDao.getIpCustomElementsData(request.getIpsn(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public RiCustomDataGetResponseDTO getRiCustomElementsData(RiCustomDataGetRequestDTO request) throws SQLException{
        RiCustomDataGetResponseDTO response = new RiCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<RiCustomData> savedData = customElementDao.getRiCustomElementsData(request.getRisn(), elementIdList, request.getBusinessUnit(), request.getScreenName());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public CustomElementsSaveInBatchResponseDTO saveSnCustomDataInBatches(CustomElementsSaveInBatchRequestDTO request) throws  SQLException, Exception {
        CustomElementsSaveInBatchResponseDTO response = new CustomElementsSaveInBatchResponseDTO();
        boolean success = true;
        if(request.getRequestDtos() != null && request.getRequestDtos().size() > 0) {
            for(CustomElementSaveRequestDto req: request.getRequestDtos()) {
                CustomElementSaveResponseDTO res = saveSnCustomData(req);
                success = success && res.isSuccess();
            }
        }
        if(request.getGroupsToUpdate() != null && request.getGroupsToUpdate().size() > 0) {
            for(SfeWorkOrderGroups group: request.getGroupsToUpdate()) {
                group.setRevision(group.getRevision() + 1);
                group.setWhoModified(userInfo.getLoginId());
                group.setDateModified(dateUtils.getCurrentUTCDate());
            }
            shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(request.getGroupsToUpdate(), false);
            response.setUpdatedGroups(request.getGroupsToUpdate());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO applyCustomDataChangesFromShopDataToAllBatchesInAGroup(ApplyCustomElementChangesToAllBatchInAGroupRequestDTO request) throws Exception {
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        List<OperationStepBatchDTO> groupRecordDtos = request.getGroupRecordDtos();
        Date now = dateUtils.getCurrentUTCDate();
        String whoModified = userInfo.getLoginId();
        boolean success = true;
        if(groupRecordDtos != null && !groupRecordDtos.isEmpty()) {
            List<SfeWorkOrderGroups> groupsToBeUpdated = new ArrayList<>();
            for(OperationStepBatchDTO groupRecordDto : groupRecordDtos) {
                SfeBatchRecordsDTO batchRecordDto = extractBatchRecodDtoFromGroupRecordDto(groupRecordDto, request.getOpCollectionBatchNumber(), request.getOperationTimeLapseDataPk());
                SfeBatchRecords batchRecord = updateOrSaveBatchRecordOnCustomDataSave(batchRecordDto, request.isWorkOrderSerializable(), true, now, whoModified);
                groupsToBeUpdated.add(extractGroupRecordFromGroupDto(groupRecordDto));
                boolean needToSaveCustomData = request.isCustomDataEdited() && request.getCustomElementsData() != null && !request.getCustomElementsData().isEmpty();
                success = success && initiateCustomDataSave(needToSaveCustomData, request.getCustomElementsData(), request.getLoginId(), groupRecordDto.getMinStepSn(), groupRecordDto.getWorkOrder(), null, groupRecordDto.getOperationCode(),
                            groupRecordDto.getStepOrder(), groupRecordDto.getOperationStatus(), groupRecordDto.getPartNumber(), "SN", groupRecordDto.getBusinessUnit(), request.getgOperationPk(),
                            groupRecordDto.getOpcodeRevision(), "shopData", batchRecord != null ? batchRecord.getBatchNumber() : null);
            }
            updateGroupRecordsOnCustomElementUpdate(groupsToBeUpdated, whoModified, now, false);
        }
        response.setSuccess(success);
        return response;
    }

    public SfeWorkOrderGroups extractGroupRecordFromGroupDto(OperationStepBatchDTO groupRecordDto) {
        SfeWorkOrderGroups groupRecord = new SfeWorkOrderGroups();
        BeanUtils.copyProperties(groupRecordDto, groupRecord);
        groupRecord.setSnsn(groupRecordDto.getMinStepSn());
        return groupRecord;
    }

    public SfeBatchRecordsDTO extractBatchRecodDtoFromGroupRecordDto(OperationStepBatchDTO groupRecordDto, String opCollectionBatchNumber,
                                                                       Long operationTimeLapseDataPk) {
        SfeBatchRecordsDTO batchRecordDto = new SfeBatchRecordsDTO();
        SfeBatchRecords batchRecord = new SfeBatchRecords();
        createBatchRecordObjFromGroupRecord(groupRecordDto, batchRecord);
        batchRecordDto.setBatchReocord(batchRecord);
        batchRecordDto.setIsNewBatch(groupRecordDto.getSfeBatchRecordsPk() == 0);
        batchRecordDto.setOpCollectionBatchNumber(opCollectionBatchNumber);
        batchRecordDto.setOperationTimeLapseDataPk(operationTimeLapseDataPk);
        batchRecordDto.setSerialNumbersAssociatedToBatch(getBatchToSerialRecordFromGroupDto(groupRecordDto));
        return batchRecordDto;
    }

    public void createBatchRecordObjFromGroupRecord(OperationStepBatchDTO groupRecord, SfeBatchRecords batchRecord) {
        batchRecord.setSfeBatchRecordsPk(groupRecord.getSfeBatchRecordsPk());
        batchRecord.setBatchNumber(groupRecord.getBatchNumber() != null ? groupRecord.getBatchNumber() : "001");
        batchRecord.setBusinessUnit(groupRecord.getBusinessUnit());
        batchRecord.setQuantity(BigDecimal.valueOf(groupRecord.getQuantity()));
        batchRecord.setSnsn(groupRecord.getMinStepSn());
        batchRecord.setStatus(groupRecord.getStatus());
        batchRecord.setRevision(groupRecord.getBatchRevision());
    }

    public List<SfeBatchToSerialNums> getBatchToSerialRecordFromGroupDto(OperationStepBatchDTO groupRecordDto) {
        List<SfeBatchToSerialNums> batchToSerialRelRecords = new ArrayList<>();
        if(groupRecordDto.getSerialNumbersAssociatedToBatch() != null && !groupRecordDto.getSerialNumbersAssociatedToBatch().isEmpty()) {
            batchToSerialRelRecords.addAll(groupRecordDto.getSerialNumbersAssociatedToBatch());
        } else if(groupRecordDto.getSerialNum() != null) {
            //No batch record yet been created, need to add the group record's serial num in new batch's serial rel
            List<GSerialAssign> serialAssignRecordsForWo =  gSerialAssignDAO.getGSerialAssignRecords(groupRecordDto.getWorkOrder(), groupRecordDto.getBusinessUnit());
            if(serialAssignRecordsForWo != null && !serialAssignRecordsForWo.isEmpty()) {
                GSerialAssign serialAssignRecord = serialAssignRecordsForWo.stream().filter(serialRecord -> serialRecord.getSerialnum().equals(groupRecordDto.getSerialNum()))
                        .findFirst().orElse(null);
                if(serialAssignRecord != null) {
                    SfeBatchToSerialNums batchToSerialNumRel = new SfeBatchToSerialNums();
                    batchToSerialNumRel.setgSerialAssignPk(serialAssignRecord.getGSerialAssignPk());
                    batchToSerialRelRecords.add(batchToSerialNumRel);
                }
            }
        }
        return batchToSerialRelRecords;
    }

    public CustomElementSaveResponseDTO saveSnCustomData(CustomElementSaveRequestDto req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        LOGGER.error("TWJ-8833: sn custom data with batch record save is started ");
        boolean success = true;
        SfeBatchRecords batchRecord = null;
        SfeBatchRecordsDTO batchRecordDTO = req.getBatchRecordDTO();
        Date now = dateUtils.getCurrentUTCDate();
        String whoModified = userInfo.getLoginId();
        if(batchRecordDTO != null) {
            LOGGER.error("TWJ-8833: batch record save is started ");
            batchRecord = updateOrSaveBatchRecordOnCustomDataSave(batchRecordDTO, req.isWorkOrderSerializable(), false, now, whoModified);
            LOGGER.error("TWJ-8833: batch record save is completed ");
        }

        if(req.getGroupRecord() != null) {
            updateGroupRecordsOnCustomElementUpdate(Arrays.asList(req.getGroupRecord()), whoModified, now, false);
        }

//      TODO: If we prevent to update data segment without batch then need to bring it into upper if block
        boolean needToSaveCustomElementData = req.isCustomDataEdited()
                && req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty();
        List<SnCustomElementDataDTO> customElementData = req.getCustomElementsData();

        // Use batchNumber from request if provided, otherwise use batchNumber from batchRecord
        String batchNumberToUse = req.getBatchNumber() != null ? req.getBatchNumber()
                : (batchRecord != null ? batchRecord.getBatchNumber() : null);

        success = initiateCustomDataSave(needToSaveCustomElementData, customElementData, req.getLoginId(), req.getModuleSn(), req.getWorkOrder(), req.getWorkCenter(), req.getOperationCode(), req.getStepOrder(), req.getOperationStatus(), req.getPartNumber(), req.getModuleType(),
                req.getBusinessUnit(), req.getModuleFk(), req.getModuleRev(), req.getScreenName(),
                batchNumberToUse);

        response.setSuccess(success);
        return response;
    }

    public boolean initiateCustomDataSave(boolean needToSave, List<SnCustomElementDataDTO> customElementData, String whoModified, long moduleSn, String workOrder, String workCenter, String operationCode, long stepOrder, String operationStatus, String partNumber, String moduleType, String businessUnit,
                                          long operationPk, long operationRev, String screenName, String batchNumber) throws Exception {
        if(needToSave) {
            return saveCustomElementData(customElementData, whoModified, moduleSn, workOrder, workCenter, operationCode, stepOrder, operationStatus, partNumber, moduleType,
                    businessUnit, operationPk, operationRev, screenName, batchNumber);
        }
        return true;
    }


    public void updateGroupRecordsOnCustomElementUpdate(List<SfeWorkOrderGroups> groupRecords, String whoModified, Date now, boolean isNew) throws Exception {
        List<SfeWorkOrderGroups> updatedGroupRecords = new ArrayList<>();
        for(SfeWorkOrderGroups group : groupRecords) {
            updateGroupRecord(group, whoModified, now);
            updatedGroupRecords.add(group);
        }
        shopFloorDAO.saveOrUpdateSfeWorkOrderGroupsList(updatedGroupRecords, isNew);
    }

    public void updateGroupRecord(SfeWorkOrderGroups groupRecord, String whoModified, Date now) {
        groupRecord.setRevision(groupRecord.getRevision() + 1);
        groupRecord.setWhoModified(whoModified);
        groupRecord.setDateModified(now);
    }

    public SfeBatchRecords updateOrSaveBatchRecordOnCustomDataSave(SfeBatchRecordsDTO batchRecordDTO, boolean isWorkOrderSerializable, boolean updatingBatchFromGroupManagementShopData,
                                                                   Date now, String whoModified) throws Exception {
        boolean isNew = true;
        SfeBatchRecords batchRecord = batchRecordDTO.getBatchReocord();
        List<SfeBatchToSerialNums> reqSerialNums = batchRecordDTO.getSerialNumbersAssociatedToBatch();
        batchRecord.setWhoModified(whoModified);
        batchRecord.setDateModified(now);
        LOGGER.error("TWJ-8833: batchRecords to be saved: " + batchRecord.toString());
        List<SfeBatchToSerialNums> relationsToSave = new ArrayList();
        if(batchRecord.getSfeBatchRecordsPk() != 0) {
            isNew = false;
            batchRecord.setRevision(batchRecord.getRevision()+1);
            LOGGER.error("TWJ-8833: batch record is not new therefore the revision being incremented to " + batchRecord.getRevision());
            //For group management shop data, only custom elements will be saved, serials will be assigned from outside shop data modal
            if(isWorkOrderSerializable && !updatingBatchFromGroupManagementShopData) {
                relationsToSave = getBatchToSerialRelationsToSave(batchRecord, reqSerialNums, now);
            }
        } else {
            batchRecord.setRevision(1);
            LOGGER.error("TWJ-8833: batch record is new therefore the revision being set to " + batchRecord.getRevision());
            if(isWorkOrderSerializable && reqSerialNums != null && reqSerialNums.size() > 0) {
                updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(reqSerialNums, null, whoModified, now, relationsToSave);
            }
        }
        //Check if SFE Batch Records Hist Exists for the new Revision record
        SfeBatchRecordsHist histRecord = shopFloorDAO.getMaxSfeBatchRecordsHistByRevision(batchRecord.getSnsn(), batchRecord.getBusinessUnit(), batchRecord.getBatchNumber());
        if(histRecord != null && histRecord.getRevision() >= batchRecord.getRevision()) {
            LOGGER.error("TWJ-8833: Bad history record with greater revision being found which is: ");
            LOGGER.error("TWJ-8833: " + histRecord.toString());
            batchRecord.setRevision(histRecord.getRevision()+1);
            LOGGER.error("TWJ-8833: Revision of current batch has been incremented dut to bad history record. New revision is: " + batchRecord.getRevision());
        }

        OpTimeLapseBatchRel newTimeLapseBatchRel = getUpdatedTimeLapseBatchRelOnCustomElementUpdate(batchRecordDTO, batchRecord, now);
        LOGGER.error("TWJ-8833: Actual batch update dao call being started");
        shopFloorDAO.updateOrSaveSfeBatchRecords(batchRecord, isNew, relationsToSave, newTimeLapseBatchRel);
        LOGGER.error("TWJ-8833: Actual batch update dao call ended");
        return batchRecord;
    }

    public OpTimeLapseBatchRel getUpdatedTimeLapseBatchRelOnCustomElementUpdate(SfeBatchRecordsDTO batchRecordDTO, SfeBatchRecords batchRecord, Date now) {
        OpTimeLapseBatchRel newTimeLapseBatchRel = null;
        if (!StringHelper.isNullorEmpty(batchRecordDTO.getOpCollectionBatchNumber())) {
            OpTimeLapseBatchRel existingTimeLapseBatchRel = shopFloorDAO.getOpTimeLapseBatchRelByTimeLapseBatch(batchRecordDTO.getOperationTimeLapseDataPk(), batchRecord.getBatchNumber(), batchRecord.getSnsn());
            newTimeLapseBatchRel = new OpTimeLapseBatchRel();
            if(!isNull(existingTimeLapseBatchRel)) {
                newTimeLapseBatchRel.setOpTimeLapseBatchRelPk(existingTimeLapseBatchRel.getOpTimeLapseBatchRelPk());
            }
            newTimeLapseBatchRel.setOperationTimeLapseDataPk(batchRecordDTO.getOperationTimeLapseDataPk());
            newTimeLapseBatchRel.setBatchNumber(batchRecord.getBatchNumber());
            newTimeLapseBatchRel.setOpCollectionBatchNumber(batchRecordDTO.getOpCollectionBatchNumber());
            newTimeLapseBatchRel.setSnsn(batchRecord.getSnsn());
            newTimeLapseBatchRel.setrStatus("A");
            newTimeLapseBatchRel.setWhoModified(userInfo.getLoginId());
            newTimeLapseBatchRel.setDateModified(now);
        }
        return newTimeLapseBatchRel;
    }



    public List<SfeBatchToSerialNums> getBatchToSerialRelationsToSave(SfeBatchRecords batchRecord, List<SfeBatchToSerialNums> reqSerialNums, Date now) {
        List<SfeBatchToSerialNums> relationsToSave = new ArrayList();
        //Finding mismathes in existing associations and updated associations
        List<SfeBatchToSerialNums> existingSerialNums = shopFloorDAO.getSerialNumbersListPerBatch(
                batchRecord.getSfeBatchRecordsPk());
        if(existingSerialNums != null && existingSerialNums.size() > 0) {
            relationsToSave.addAll(findToBeUpdatedBatchToSerialRel(existingSerialNums, reqSerialNums, now));
        } else {
            if(reqSerialNums != null && reqSerialNums.size() > 0) {
                updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(reqSerialNums, null, userInfo.getLoginId(), now, relationsToSave);
            }
        }
        return relationsToSave;
    }

    public List<SfeBatchToSerialNums> findToBeUpdatedBatchToSerialRel(List<SfeBatchToSerialNums> existingSerialNums, List<SfeBatchToSerialNums> reqSerialNums, Date now) {
        List<SfeBatchToSerialNums> relationsToSave = new ArrayList<>();
        String whoModified = userInfo.getLoginId();
        if(reqSerialNums != null && reqSerialNums.size() > 0) {
            List<SfeBatchToSerialNums> updatedSerialNums = new ArrayList<SfeBatchToSerialNums>
                    (reqSerialNums);
            List<Long> updateSerialPks = updatedSerialNums.stream()
                    .map(serial -> serial.getgSerialAssignPk()).collect(Collectors.toList());
            List<Long> requestedSerialPks = new ArrayList<Long> (updateSerialPks);
            List<Long> existingSerialPks = existingSerialNums.stream()
                    .map(serial -> serial.getgSerialAssignPk()).collect(Collectors.toList());
            //Finding newly added association and saving them
            updateSerialPks.removeAll(existingSerialPks);

            if(updateSerialPks.size() > 0) {
                updatedSerialNums = updatedSerialNums.stream()
                        .filter(serial -> updateSerialPks.contains(serial.getgSerialAssignPk()))
                        .collect(Collectors.toList());
                updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(updatedSerialNums, null, whoModified, now, relationsToSave);
            }
            //Finding deleted associations and deleting them from db
            existingSerialPks.removeAll(requestedSerialPks);
            if(existingSerialPks.size() > 0){
                existingSerialNums = existingSerialNums.stream()
                        .filter(serial -> existingSerialPks.contains(serial.getgSerialAssignPk()))
                        .collect(Collectors.toList());
                updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(existingSerialNums, "I", whoModified, now, relationsToSave);
            }
        } else {
            updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(existingSerialNums, "I", whoModified, now, relationsToSave);
        }
        return relationsToSave;
    }

    public void updateBatchToSerialRelRecordsToHaveUpdatedDateAndWhoModified(List<SfeBatchToSerialNums> batchToSerials, String rStatus, String whoModified, Date now,
                                                                             List<SfeBatchToSerialNums> relationsToSave) {
        for(SfeBatchToSerialNums serial : batchToSerials) {
            serial.setWhoModified(whoModified);
            serial.setDateModified(now);
            if(rStatus != null) {
                serial.setrStatus(rStatus);
            }
            relationsToSave.add(serial);
        }
    }


    public CustomElementSaveResponseDTO saveNcCustomData(NcCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveNcCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getNcsn(), req.getNcLetter(), req.getNcLine(), req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveChCustomData(ChCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveChCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getChsn(), req.getChLetter(), req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveAmCustomData(AmCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveAmCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getAmsn(), req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveDmCustomData(DmCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveDmCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getDmsn(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveGtCustomData(GtCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveGtCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getToolNum(), req.getBusinessUnit(), req.getScreenName());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveIpCustomData(IpCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveIpCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getIpsn(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementSaveResponseDTO saveRiCustomData(RiCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveRiCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getRisn(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    @Transactional
    public void createNewElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException {
        createNewElement(sessionFactory.getCurrentSession(), request, response);
    }

    public void createNewElement(Session session, CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException {
        GUiElements uiElement = new GUiElements();
        this.initializeCustomElement(uiElement, request);
        uiElement.setRevision(1);
        boolean success = customElementDao.createCustomElement(session, uiElement, request.getAttributes());
        // custom Logic for timeLapse
        if("timeLapseEvent".equals(uiElement.getElementType())) {
            updateAttributeForTimeLapseEvent(uiElement);
        }

        CustomElementDTO elementDto = new CustomElementDTO();
        String[] propertiesToIgnore = {"attributes"};
        PropertyHelper.copyProperties(uiElement, elementDto, propertiesToIgnore);
        if (uiElement.getAttributes() != null) {
            Clob clobObject = uiElement.getAttributes();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            elementDto.setAttributes(clobString);
        }
        response.setElement(elementDto);
        response.setSuccess(success);
    }

    @Transactional
    public void updateElement(CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException{
        updateElement(sessionFactory.getCurrentSession(), request, response);
    }

    public void setElementProperties(GUiElements uiElement, CustomElementCreateRequestDTO request) {
        uiElement.setLabel(request.getLabel());
        uiElement.setRevision(uiElement.getRevision()+1);
        uiElement.setElementType(request.getElementType());
        uiElement.setWhoModified(isNull(request.getWhoModified()) ? request.getLoginId() : request.getWhoModified());
        uiElement.setDateModified(isNull(request.getDateModified()) ? dateUtils.getCurrentUTCDate() : request.getDateModified());
        uiElement.setMruCapable(request.getMruCapable());
        uiElement.setGroupName(request.getGroupName());
        uiElement.setAppliesToOperation(request.getAppliesToOperation());
        uiElement.setAppliesToNC(request.getAppliesToNC());
        uiElement.setAppliesToRI(request.getAppliesToRI());
        uiElement.setAppliesToIP(request.getAppliesToIP());
        uiElement.setAppliesToCH(request.getAppliesToCH());
        uiElement.setAppliesToCA(request.getAppliesToCA());
        uiElement.setAppliesToAM(request.getAppliesToAM());
        uiElement.setAppliesToDM(request.getAppliesToDM());
        uiElement.setAppliesToGT(request.getAppliesToGT());
        uiElement.setAppliesToSR(request.getAppliesToSR());
        uiElement.setAppliesToAPQ(request.getAppliesToAPQ() != null ? request.getAppliesToAPQ() : "F");
        uiElement.setAppliesToRSK(request.getAppliesToRSK() != null ? request.getAppliesToRSK() : "F");
        uiElement.setAppliesToFME(request.getAppliesToFME() != null ? request.getAppliesToFME() : "F");
        uiElement.setAppliesToCM(request.getAppliesToCM() != null ? request.getAppliesToCM() : "F");
        uiElement.setAppliesToFleetManagement(request.getAppliesToFleetManagement() != null ? request.getAppliesToFleetManagement() : "F");
        uiElement.setAppliesToSN(request.getAppliesToSN() != null ? request.getAppliesToSN() : "F");
        uiElement.setDataCaptureLevel(request.getDataCaptureLevel());
        uiElement.setMachineCapable(request.getMachineCapable());
        uiElement.setMachineDataDeviceId(request.getMachineDataDeviceId());
        uiElement.setMachineDataRetrievalMethod(request.getMachineDataRetrievalMethod());
        uiElement.setMachineDataTestName(request.getMachineDataTestName());
        uiElement.setToleranceValidation(request.getToleranceValidation() != null ? request.getToleranceValidation() : "N");
        uiElement.setSegmentStyle(request.getSegmentStyle());
        uiElement.setSegmentStyleFormData(request.getSegmentStyleFormData());
        uiElement.setSegmentStyleHours(request.getSegmentStyleHours());
        uiElement.setSegmentStyleUse(request.getSegmentStyleUse());
    }

    public void updateElement(Session session, CustomElementCreateRequestDTO request, CustomElementCreateResponseDTO response) throws SQLException, IOException{
        GUiElements uiElement = customElementDao.getUiElementByPk(session, request.getGUiElementsPk());
        if(!request.isNonUpdateRevision()) {
            //Create new element with updated data
            this.setElementProperties(uiElement, request);
        }
        boolean success = customElementDao.createCustomElement(session, uiElement, request.getAttributes());
        // custom Logic for timeLapse
        if("timeLapseEvent".equals(uiElement.getElementType())) {
            updateAttributeForTimeLapseEvent(uiElement);
        }
        CustomElementDTO elementDto = new CustomElementDTO();
        String[] propertiesToIgnore = {"attributes"};
        PropertyHelper.copyProperties(uiElement, elementDto, propertiesToIgnore);
        if (uiElement.getAttributes() != null) {
            Clob clobObject = uiElement.getAttributes();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            elementDto.setAttributes(clobString);
        }
        response.setElement(elementDto);
        response.setSuccess(success);
    }

    private void initializeCustomElement(GUiElements uiElement, CustomElementCreateRequestDTO request) throws SQLException {
        uiElement.setRStatus("A");
        uiElement.setRevision(1);
        uiElement.setBusinessUnit(request.getBusinessUnit());
        setElementProperties(uiElement, request);
    }

    private boolean processFormatCriteria(QueryCriteria crit, List<SnCustomElementDataDTO> elementDataList, String workCenter, String operationCode, String operationStatus, String partNumber, List<QueryCriteria> timeCrit) {
        switch(crit.getColumnValue()) {
            case "segmentType":
                for ( CustomElementDataDTO cd : elementDataList ) {
                    GUiElements gUiElement = customElementDao.getUiElementByElementId(cd.getElementId());
                    String type = gUiElement.getElementType();
                    if ( crit.getCriteriaValue().contains(type) ) {
                        if ("INLIST1".equals(crit.getOperationValue())) {
                            return true;
                        }
                    } else {
                        if ("NOTINLIST1".equals(crit.getOperationValue())) {
                            return true;
                        }
                    }
                }
                return false;
            case "segmentName":
                for ( CustomElementDataDTO cd : elementDataList ) {
                    GUiElements gUiElement = customElementDao.getUiElementByElementId(cd.getElementId());
                    String label = gUiElement.getLabel();
                    if ( crit.getCriteriaValue().contains(label) ) {
                        if ("INLIST2".equals(crit.getOperationValue())) {
                            return true;
                        }
                    } else {
                        if ("NOTINLIST2".equals(crit.getOperationValue())) {
                            return true;
                        }
                    }
                }
                return false;
            case "timeElapsed":
                timeCrit.add(crit);
                return true;
            case "timeRemain":
                timeCrit.add(crit);
                return true;
            case "workCenter":
                if ( crit.getCriteriaValue().contains(workCenter) ) {
                    return true;
                }
                return false;
            case "operationCode":
                if ( crit.getCriteriaValue().contains(operationCode) ) {
                    return true;
                }
                return false;
            case "stepOrder":
                break;
            case "operationStatus":
                if ( crit.getCriteriaValue().contains(operationStatus) ) {
                    return true;
                }
                return false;
            case "partNumber":
                if ( partNumber != null ) {
                    String src = (String) crit.getCriteriaValue().get(0);
                    switch(crit.getOperationValue()) {
                        case "START":
                            if ( partNumber.startsWith(src) ){
                                return true;
                            }
                            return false;
                        case "END":
                            if ( partNumber.endsWith(src) ){
                                return true;
                            }
                            return false;
                        case "CONTAIN":
                            if ( partNumber.contains(src) ){
                                return true;
                            }
                            return false;
                        case "NOTCONTAIN":
                            if ( !partNumber.contains(src) ){
                                return true;
                            }
                            return false;
                        default:
                            return false;
                    }
                }
                return false;
            default:
                return false;
        }
        return false;
    }

    private boolean processFormatGroup(JsonNode node, ObjectMapper mapper, List<SnCustomElementDataDTO> elementDataList,  String workOrder, String workCenter, String operationCode, long stepOrder, String operationStatus, String partNumber, List<QueryCriteria> timeCrit) throws Exception {
        JsonNode conditionNode = node.get("conditions");

        if ( conditionNode != null && conditionNode.isArray() && conditionNode.size() > 0 ) {

            JsonNode newRelationNode = node.get("relation");
            String relation = null;
            if(newRelationNode == null || newRelationNode.isNull()) {
                // default if not present in group
                relation = "AND";
            } else {
                relation = newRelationNode.asText();
            }

            Iterator iter = conditionNode.iterator();
            List<QueryCriteria> accum = new ArrayList<>();
            if ( "AND".equals(relation) ) {
                while(iter.hasNext()) {
                    JsonNode nextNode = (JsonNode)iter.next();
                    if(nextNode.has("conditions")) {
                        List<QueryCriteria> tc = new ArrayList<>();
                        boolean res = processFormatGroup(nextNode, mapper, elementDataList, workOrder, workCenter, operationCode, stepOrder, operationStatus, partNumber,  tc);
                        if ( !res ) {
                            return false;
                        }
                        accum.addAll(tc);
                    } else {
                        List<QueryCriteria> tc = new ArrayList<>();
                        QueryCriteria crit = mapper.treeToValue(nextNode, QueryCriteria.class);
                        boolean res = processFormatCriteria(crit, elementDataList, workCenter, operationCode, operationStatus, partNumber,  tc);
                        if ( !res ) {
                            return false;
                        }
                        accum.addAll(tc);
                    }
                }
                timeCrit.addAll(accum);
                return true;
            } else {
                boolean retval = false;
                while(iter.hasNext()) {
                    JsonNode nextNode = (JsonNode)iter.next();
                    if(nextNode.has("conditions")) {
                        List<QueryCriteria> tc = new ArrayList<>();
                        boolean res = processFormatGroup(nextNode, mapper, elementDataList, workOrder, workCenter, operationCode, stepOrder, operationStatus, partNumber,  tc);
                        if ( res ) {
                            retval = true;
                            accum.addAll(tc);
                        }
                    } else {
                        List<QueryCriteria> tc = new ArrayList<>();
                        QueryCriteria crit = mapper.treeToValue(nextNode, QueryCriteria.class);
                        boolean res = processFormatCriteria(crit, elementDataList, workCenter, operationCode, operationStatus, partNumber,  tc);
                        if ( res ) {
                            retval = true;
                            accum.addAll(tc);
                        }
                    }
                }
                timeCrit.addAll(accum);
                return retval;
            }
        }
        return false;
    }

    private boolean formatApplies(ConditionalFormat format, List<SnCustomElementDataDTO> elementDataList, String workOrder, String workCenter, String operationCode, long stepOrder, String operationStatus, String partNumber, List<QueryCriteria> timeCrit) throws Exception {
        // do conditions
        // no notifications, nothing to do
        if ( !"T".equals(format.getSendEmail()) && !"T".equals(format.getSendSms()) ) {
            return false;
        }

        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode node = objectMapper.readTree(format.getConditions());
        return processFormatGroup(node, objectMapper, elementDataList, workOrder, workCenter, operationCode, stepOrder, operationStatus, partNumber,  timeCrit);

    }

    public boolean saveCustomElementData(List<SnCustomElementDataDTO> elementDataList, String whoModified, long moduleSn, String workOrder, String workCenter, String operationCode, long stepOrder, String operationStatus, String partNumber, String moduleType, String businessUnit, long operationPk, long operationRev, String screenName, String batchNumber) throws Exception {
        boolean success = true;
        //Check for locked revisions of element
        List<GUiElementsRevisions> elementsSavedRevisionList = new ArrayList();
        if(moduleSn != 0 && !StringHelper.isNullorEmpty(businessUnit)) {
            elementsSavedRevisionList = customElementDao.getAllElementsPkByModuleSn(moduleSn, businessUnit, "SN");
        }
        if(elementsSavedRevisionList.isEmpty()) {
            //Lock custom element revisions if not done already
            CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
            customElementRequest.setModuleFk(operationPk);
            customElementRequest.setModuleRev(operationRev);
            customElementRequest.setModuleName("SN");
            CustomElementGetResponseDTO customElements = this.getElementsByCustomRecord(customElementRequest);
            if(!customElements.getElements().isEmpty()) {
                for(int i=0; i<customElements.getElements().size(); i++){
                    GUiElementsRevisions elementRev = new GUiElementsRevisions("SN", moduleSn, customElements.getElements().get(i).getElementId(), customElements.getElements().get(i).getGUiElementsPk(), customElements.getElements().get(i).getRevision(), businessUnit);
                    customElementDao.saveOrUpdateElementRevision(elementRev);
                }
            }
        }

        moduleType = (StringUtils.isEmpty(moduleType) ? "SN" : moduleType);
        List<ConditionalFormat> formatConditions = conditionalFormatDAO.getEnabledList(whoModified, moduleType);
        Iterator iter = formatConditions.iterator();
        while ( iter.hasNext() ) {
            ConditionalFormat format = (ConditionalFormat)iter.next();
            if ( !"T".equals(format.getSendEmail()) && !"T".equals(format.getSendSms()) ) {
                iter.remove();
                continue;
            }
            if ( !StringUtils.contains(format.getConditions(), "timeElapsed") && !StringUtils.contains(format.getConditions(), "timeRemain")  ) {
                iter.remove();
                continue;
            }
        }

        String template = "The condition '$condDesc$' has been met for the following:\nWork Order: $workOrder$\nOperation Code: $operationCode$\nStep Order: $stepOrder$";
        Map<String, Long> lastUsedPieceSequence = new HashMap<>();

        for(SnCustomElementDataDTO elementData : elementDataList){
            SnCustomData snCustomDataOld = new SnCustomData();
            if (!elementData.isIsNewPieceDataRow()) {
                snCustomDataOld = customElementDao.getAlreadySnSavedDataForElement(elementData.getElementId(), moduleSn,
                        elementData.getSerialNum(), businessUnit, screenName, batchNumber, elementData.getPieceSequence());

            }
            SnCustomData snCustomData = new SnCustomData();
            if(snCustomDataOld != null && !elementData.isIsNewPieceDataRow()) {
                BeanUtils.copyProperties(snCustomDataOld, snCustomData);
                snCustomData.setSnCustomDataPk(0);
                snCustomData.setrStatus("A");
                snCustomData.setRevision(snCustomData.getRevision() + 1);
            } else {
                snCustomData.setRevision(1);
                snCustomData.setElementId(elementData.getElementId());
                snCustomData.setSnsn(moduleSn);
                snCustomData.setSerialNum(elementData.getSerialNum());
                snCustomData.setBusinessUnit(businessUnit);
                snCustomData.setrStatus("A");
                snCustomData.setGUiElementsFk(elementData.getGUiElementsFk());
                snCustomData.setBatchNumber(batchNumber);
                if (elementData.isIsNewPieceDataRow()) {
                    String key = elementData.getSerialNum() + "#" + elementData.getPieceSequence();
                    Long nextpieceSequenceNumber = null;
                    if (lastUsedPieceSequence.size() == 0 || !lastUsedPieceSequence.containsKey(key)) {
                        nextpieceSequenceNumber = customElementDao.getNextPieceSequenceNumber(moduleSn, batchNumber, businessUnit);
                        lastUsedPieceSequence.put(key, nextpieceSequenceNumber );
                    } else {
                        nextpieceSequenceNumber =  lastUsedPieceSequence.get(key);
                    }
                    snCustomData.setPieceSequence(nextpieceSequenceNumber);
                }
//                snCustomData.setPieceSequence(elementData.getPieceSequence());
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("SN", businessUnit, elementData.getMemoText(), snCustomData.getTextMtsn());
                snCustomData.setTextMtsn(mtsn);
            }
            snCustomData.setTextValue(elementData.getTextValue());
            snCustomData.setNumberValue(elementData.getNumberValue());
            snCustomData.setDateValue(elementData.getDateValue());
            snCustomData.setAttachmentGrp(elementData.getAttachmentGrp());
            snCustomData.setStartTime(elementData.getStartTime());
            snCustomData.setEndTime(elementData.getEndTime());
            snCustomData.setElapsedTime(elementData.getElapsedTime());
            snCustomData.setWhoModified(whoModified);
            snCustomData.setDateModified(dateUtils.getCurrentUTCDate());
            if(StringHelper.isNullorEmpty(screenName) ){
                snCustomData.setScreenName("shopData");
            } else {
                snCustomData.setScreenName(screenName);
            }
            success = customElementDao.saveOrUpdateCustomData(snCustomData);

            // Note: SN_CUSTOM_DATA_SUMMARY will be updated at the end of this method for all elements

            // Retrieve element metadata for conditional format processing below
            GUiElements gUiElement = customElementDao.getUiElementByElementId(elementData.getElementId());

            // gUiElement used for conditional format processing
            if(gUiElement != null && gUiElement.getElementType().equals("timeControlled") &&
                    !formatConditions.isEmpty() ) {

                AttributeClass attributeClass = new Gson().fromJson(gUiElement.getAttributes().getSubString(1, (int)gUiElement.getAttributes().length()), AttributeClass.class);
                Date enteredDate = snCustomData.getStartTime();
                int duration = attributeClass.getDuration();
                Calendar cal = Calendar.getInstance();

                boolean isDeletedExisting = false;
                format:
                for(ConditionalFormat format : formatConditions) {
                    // does format apply to this row?
                    List<QueryCriteria> colmap = new ArrayList<>();
                    boolean doesApply = formatApplies(format, elementDataList, workOrder, workCenter, operationCode, stepOrder, operationStatus, partNumber, colmap);

                    if ( !doesApply ) {
                        continue format;
                    }

                    for ( QueryCriteria crit : colmap ) {
                        cal.setTime(enteredDate);
                        int critval = (int)crit.getCriteriaValue().get(0);
                        int calval = 0;
                        if ( "timeElapsed".equals(crit.getColumnValue()) ) {
                            switch ( crit.getOperationValue() ) {
                                case "EQ":
                                    calval = critval;
                                    break;
                                case "NE":
                                    break;
                                case "GE":
                                    calval = critval;
                                    break;
                                case "LE":
                                    break;
                                default:
                                    break;
                            }
                        }
                        if ( "timeRemain".equals(crit.getColumnValue()) ) {
                            switch ( crit.getOperationValue() ) {
                                case "EQ":
                                    calval = duration - critval;
                                    break;
                                case "NE":
                                    break;
                                case "GE":
                                    break;
                                case "LE":
                                    calval = duration - critval;
                                    break;
                                default:
                                    break;
                            }
                        }
                        cal.add(Calendar.MINUTE, calval);

                        GNotificationCreateUpdateRequestDTO gNotificationCreateUpdateRequestDTOForEmail = new GNotificationCreateUpdateRequestDTO();
                        GNotificationCreateUpdateRequestDTO gNotificationCreateUpdateRequestDTOForText = new GNotificationCreateUpdateRequestDTO();

                        gNotificationCreateUpdateRequestDTOForEmail.setRecipientTo(format.getRecipients());
                        gNotificationCreateUpdateRequestDTOForEmail.setNotificationType("E");
                        gNotificationCreateUpdateRequestDTOForEmail.setModuleSn(moduleSn);
                        gNotificationCreateUpdateRequestDTOForEmail.setBusinessUnit(gUiElement.getBusinessUnit());
                        gNotificationCreateUpdateRequestDTOForEmail.setModuleName(moduleType);

                        if(snCustomData.getStartTime() != null && snCustomData.getEndTime() == null) {
                            ST notificationTemplate = new ST(template);
                            notificationTemplate.add("workOrder", workOrder);
                            notificationTemplate.add("operationCode", operationCode);
                            notificationTemplate.add("stepOrder", stepOrder);
                            notificationTemplate.add("condDesc", format.getFormatName());

                            gNotificationCreateUpdateRequestDTOForEmail.setMessageText(notificationTemplate.toString());
                            gNotificationCreateUpdateRequestDTOForEmail.setEnteredDatetime(enteredDate);
                            // need to write proper condition
                            gNotificationCreateUpdateRequestDTOForEmail.setScheduledDatetime(cal.getTime());

                            if(!isDeletedExisting) {
                                gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(true);
                                gNotificationCreateUpdateRequestDTOForEmail.setRStatus("I");
                                gNotificationCreateUpdateRequestDTOForEmail.setComments("Cancel task because of updateRelation start time.");
                                notificationService.deleteNotification(gNotificationCreateUpdateRequestDTOForEmail);
                                isDeletedExisting = true;
                                gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(false);
                            }
                            gNotificationCreateUpdateRequestDTOForEmail.setRStatus("A");
                            gNotificationCreateUpdateRequestDTOForEmail.setIsCreating(true);

                            BeanUtils.copyProperties(gNotificationCreateUpdateRequestDTOForEmail, gNotificationCreateUpdateRequestDTOForText);
                            gNotificationCreateUpdateRequestDTOForText.setNotificationType("T");
                            if ("T".equals(format.getSendEmail())) {
                                notificationService.createOrUpdateNotification(gNotificationCreateUpdateRequestDTOForEmail);
                            }
                            if ("T".equals(format.getSendSms())) {
                                BeanUtils.copyProperties(gNotificationCreateUpdateRequestDTOForEmail, gNotificationCreateUpdateRequestDTOForText);
                                gNotificationCreateUpdateRequestDTOForText.setNotificationType("T");
                                notificationService.createOrUpdateNotification(gNotificationCreateUpdateRequestDTOForText);
                            }
                        } else if(snCustomData.getStartTime()== null && snCustomData.getEndTime()== null) {
                            gNotificationCreateUpdateRequestDTOForEmail.setRStatus("I");
                            gNotificationCreateUpdateRequestDTOForEmail.setComments("Cancel task because of Un-Stamp start time.");
                            gNotificationCreateUpdateRequestDTOForEmail.setIsDeleting(true);
                            if ("T".equals(format.getSendEmail())) {
                                notificationService.deleteNotification(gNotificationCreateUpdateRequestDTOForEmail);
                            }
                            if ("T".equals(format.getSendSms())) {
                                BeanUtils.copyProperties(gNotificationCreateUpdateRequestDTOForEmail, gNotificationCreateUpdateRequestDTOForText);
                                gNotificationCreateUpdateRequestDTOForText.setNotificationType("T");
                                notificationService.createOrUpdateNotification(gNotificationCreateUpdateRequestDTOForText);
                            }
                        }
                    }
                }
            }

            //Record asset type
            if(gUiElement != null && "recordAsset".equals(gUiElement.getElementType())
                    && elementData.getRecordAssetData() != null && elementData.getRecordAssetData().size() > 0) {
                List<SnAssetCustomData> assetDataToSave = new ArrayList<>();
                Date now = dateUtils.getCurrentUTCDate();
                List<Pair<Long, SnAssetCustomData>> oldSnAssetCustomDataPkNewAssetCustomDataList = new ArrayList<>();
                for(SnAssetCustomDataSaveDTO assetSaveDto: elementData.getRecordAssetData()) {
                    SnAssetCustomData assetCustomData = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPkAndGroupNo(snCustomData.getSnCustomDataPk(), assetSaveDto.getGroupNo());
                    if(assetCustomData == null) {
                        assetCustomData = new SnAssetCustomData();
                        assetCustomData.setSnCustomDataPk(snCustomData.getSnCustomDataPk());
                        assetCustomData.setGroupNo(assetSaveDto.getGroupNo());
                    }
                    assetCustomData.setAssetValue(assetSaveDto.getAssetValue());
                    assetCustomData.setDateModified(now);
                    assetCustomData.setWhoModified(userInfo.getLoginId());
                    assetDataToSave.add(assetCustomData);
                    if (snCustomDataOld != null) {
                        SnAssetCustomData oldAssetCustomData = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPkAndGroupNo(snCustomDataOld.getSnCustomDataPk(), assetSaveDto.getGroupNo());
                        if (oldAssetCustomData != null) {
                            oldSnAssetCustomDataPkNewAssetCustomDataList.add(new Pair<>(oldAssetCustomData.getSnAssetCustomDataPk(), assetCustomData));
                        }
                    }
                }
                shopFloorDAO.saveOrUpdateObjects(assetDataToSave);
                updateGTAssetUsageRecordIfAssetChanged(oldSnAssetCustomDataPkNewAssetCustomDataList);
            }
        }

        // Save all custom data summaries at the end in a single operation
        saveCustomDataSummaries(elementDataList, businessUnit, moduleSn, batchNumber, workOrder, operationPk, operationRev);

        return success;
    }

    public void updateGTAssetUsageRecordIfAssetChanged(List<Pair<Long, SnAssetCustomData>> oldSnAssetCustomDataPkNewAssetCustomDataPairList) throws Exception {
        List<GtMasterUsage> gtMasterUsageList = new ArrayList<>();
        // get asset
        for (Pair<Long, SnAssetCustomData> pair: oldSnAssetCustomDataPkNewAssetCustomDataPairList) {
            GtMasterUsage gtMasterUsage = toolDAO.gtMasterUsageForDataSegment(pair.getLeft());
            // Update snAssetCustomDataPk
            if (gtMasterUsage != null) {
                gtMasterUsage.setSnAssetCustomDataPk(pair.getRight().getSnAssetCustomDataPk());
                gtMasterUsageList.add(gtMasterUsage);
            }
        }
        shopFloorDAO.saveOrUpdateObjects(gtMasterUsageList);
    }

    public void performOperationCompletionTransaction(List<SnCustomData> snCustomDataList, Long snTransHistSn, String loginId, Date now, String serialnum, String batchNumber, Session session) throws Exception {
        if(snCustomDataList != null) {
            for(SnCustomData elementData : snCustomDataList){
                if((StringHelper.isNullorEmpty(elementData.getSerialNum())
                        || elementData.getSerialNum().equals(serialnum)
                        || elementData.getSerialNum().contains("Piece"))
                        && Objects.equals(batchNumber, elementData.getBatchNumber())) {

                    SnCustomData snCustomDataOld = session != null ?
                            customElementDao.getAlreadySnSavedDataForElement(session, elementData.getElementId(),
                            elementData.getSnsn(), elementData.getSerialNum(), elementData.getBusinessUnit(), elementData.getScreenName(),
                            elementData.getBatchNumber(), elementData.getPieceSequence())
                            : customElementDao.getAlreadySnSavedDataForElement(elementData.getElementId(),
                            elementData.getSnsn(), elementData.getSerialNum(), elementData.getBusinessUnit(), elementData.getScreenName(),
                            elementData.getBatchNumber(), elementData.getPieceSequence());

                    if(snCustomDataOld != null) {
                        //Create transaction record
                        SnCustomData snCustomDataTrans = new SnCustomData();
                        BeanUtils.copyProperties(snCustomDataOld, snCustomDataTrans);
                        snCustomDataTrans.setSnCustomDataPk(0);
                        snCustomDataTrans.setRevision(1);
                        snCustomDataTrans.setSnsn(0);
                        snCustomDataTrans.setSnTransHistSnsn(snTransHistSn);
                        if (StringHelper.isNullorEmpty(snCustomDataTrans.getSerialNum())) {
                            snCustomDataTrans.setSerialNum(serialnum);
                        }
                        if(session != null) {
                            customElementDao.saveOrUpdate(session, snCustomDataTrans);
                        } else {
                            customElementDao.saveOrUpdateCustomData(snCustomDataTrans);
                        }

                        //Create transaction record for custom data calculation element
                        SnCustDataCalcHist customData = session != null ?
                                customElementDao.getSnCustDataCalcHist(session, elementData.getSnsn(), snCustomDataOld.getElementId(), snCustomDataOld.getBusinessUnit(), 0, snCustomDataOld.getBatchNumber())
                                : customElementDao.getSnCustDataCalcHist(elementData.getSnsn(), snCustomDataOld.getElementId(), snCustomDataOld.getBusinessUnit(), 0, snCustomDataOld.getBatchNumber());

                        if(customData != null && customData.getCustomDataCalc() != null) {
                            try {
                                String jsonString = customData.getCustomDataCalc().getSubString(1, (int) customData.getCustomDataCalc().length());
                                SnCustDataCalcHist newSnCustDataCalcRecord = new SnCustDataCalcHist();
                                String[] propertiesToIgnore = {"snCustDataCalcHistPk", "whoModified", "dateModified", "revision", "customDataCalc"};
                                PropertyHelper.copyProperties(customData, newSnCustDataCalcRecord, propertiesToIgnore);
                                newSnCustDataCalcRecord.setWhoModified(userInfo.getLoginId());
                                newSnCustDataCalcRecord.setDateModified(dateUtils.getCurrentUTCDate());
                                newSnCustDataCalcRecord.setRevision(1);
                                newSnCustDataCalcRecord.setSnsn(0);
                                newSnCustDataCalcRecord.setSnTransHistSnsn(snTransHistSn);
                                newSnCustDataCalcRecord.setSerialNum(serialnum);
                                newSnCustDataCalcRecord.setSnCustDataCalcHistPk(0);
                                if(session != null) {
                                    customElementDao.saveSnCustDataCalcHist(session, newSnCustDataCalcRecord, jsonString);
                                } else {
                                    customElementDao.saveSnCustDataCalcHist(newSnCustDataCalcRecord, jsonString);
                                }
                            } catch (SQLException ex) {
                                java.util.logging.Logger.getLogger(CustomDataCaptureService.class.getName()).log(Level.SEVERE, null, ex);
                                throw ex;
                            }
                        }

                        //Create corresponding sn_asset_custom_data record for new sn_custom_data
                        List<SnAssetCustomData> oldAssetCustomDataList = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPk(session, snCustomDataOld.getSnCustomDataPk());
                        if(oldAssetCustomDataList != null && oldAssetCustomDataList.size() > 0) {
                            List<SnAssetCustomData> newSnAssetCustomList = new ArrayList<>();
                            for(SnAssetCustomData assetCustomData : oldAssetCustomDataList) {
                                SnAssetCustomData newAssetCustomData = new SnAssetCustomData();
                                PropertyHelper.copyProperties(assetCustomData, newAssetCustomData);
                                newAssetCustomData.setSnCustomDataPk(snCustomDataTrans.getSnCustomDataPk());
                                newAssetCustomData.setSnAssetCustomDataPk(0);
                                newAssetCustomData.setWhoModified(userInfo.getLoginId());
                                newAssetCustomData.setDateModified(now);
                                newSnAssetCustomList.add(newAssetCustomData);
                            }
                            if(session != null) {
                                shopFloorDAO.saveOrUpdateObjects(session, newSnAssetCustomList);
                            } else {
                                shopFloorDAO.saveOrUpdateObjects(newSnAssetCustomList);
                            }
                        }
                    }
                }
            }
        }
    }
    public boolean saveNcCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long ncSn, String ncLetter, long ncLine, String screenName, String businessUnit) throws Exception {
        return saveNcCustomElementData( elementDataList,  whoModified,  ncSn,  ncLetter,  ncLine,  screenName,  businessUnit, null);
    }

    public boolean saveNcCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long ncSn, String ncLetter, long ncLine, String screenName, String businessUnit, Date transactionDate) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            NcCustomData ncCustomDataOld = customElementDao.getAlreadyNcSavedDataForElement(elementData.getElementId(), ncSn, ncLetter, ncLine, screenName, businessUnit);
            NcCustomData ncCustomData = new NcCustomData();
            if(ncCustomDataOld != null) {
                if((StringHelper.isNullorEmpty(ncCustomDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : ncCustomDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((ncCustomDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (ncCustomDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((ncCustomDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : ncCustomDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((ncCustomDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : ncCustomDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((ncCustomDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (ncCustomDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((ncCustomDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (ncCustomDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((ncCustomDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (ncCustomDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((ncCustomDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null) && (ncCustomDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(ncCustomDataOld, ncCustomData);
                ncCustomData.setNcCustomDataPk(0);
                ncCustomData.setRevision(ncCustomData.getRevision() + 1);
            } else {
                ncCustomData.setRevision(1);
                ncCustomData.setElementId(elementData.getElementId());
                ncCustomData.setGUiElementsFk(elementData.getGUiElementsFk());
                if(elementData.isCarryForwardData()) {
                    ncCustomData.setScreenName("popup");
                } else {
                    ncCustomData.setScreenName(screenName);
                }
                ncCustomData.setBusinessUnit(businessUnit);
                ncCustomData.setNcsn(ncSn);
                ncCustomData.setNcLetter(ncLetter);
                ncCustomData.setNcLine(ncLine);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("NC", businessUnit, elementData.getMemoText(), 0L);
                ncCustomData.setTextMtsn(mtsn);
            }
            ncCustomData.setTextValue(elementData.getTextValue());
            ncCustomData.setNumberValue(elementData.getNumberValue());
            ncCustomData.setDateValue(elementData.getDateValue());
            ncCustomData.setAttachmentGrp(elementData.getAttachmentGrp());
            ncCustomData.setStartTime(elementData.getStartTime());
            ncCustomData.setEndTime(elementData.getEndTime());
            ncCustomData.setElapsedTime(elementData.getElapsedTime());
            ncCustomData.setDocRevision(elementData.getDocRevision());
            //End-----------actual data attributes

            ncCustomData.setWhoModified(whoModified);
            ncCustomData.setDateModified(isNull(transactionDate) ? dateUtils.getCurrentUTCDate() : transactionDate);
            success = customElementDao.saveOrUpdateCustomData(ncCustomData);
        }
        return success;
    }

    public boolean saveChCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long chSn, String chLetter, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            ChCustomData customDataOld = customElementDao.getAlreadyChSavedDataForElement(elementData.getElementId(), chSn, chLetter, screenName, businessUnit);
            ChCustomData customData = new ChCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null && customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setChCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setChsn(chSn);
                customData.setChLetter(chLetter);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("CH", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public boolean saveAmCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long amSn, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            AmCustomData customDataOld = customElementDao.getAlreadyAmSavedDataForElement(elementData.getElementId(), amSn, screenName, businessUnit);
            AmCustomData customData = new AmCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setAmCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setAmsn(amSn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("AM", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public boolean saveDmCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long dmSn, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            DmCustomData customDataOld = customElementDao.getAlreadyDmSavedDataForElement(elementData.getElementId(), dmSn, businessUnit);
            DmCustomData customData = new DmCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setDmCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setBusinessUnit(businessUnit);
                customData.setDmsn(dmSn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("DM", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public boolean saveGtCustomElementData(List<GtCustomElementDataDTO> elementDataList, String whoModified, String toolNum, String businessUnit, String screenName) throws Exception {
        boolean success = true;
        List<GtCustomData> customDataList = new ArrayList<>();
        for(GtCustomElementDataDTO elementData : elementDataList){
            GtCustomData customDataOld = customElementDao.getAlreadyGtSavedDataForElement(elementData.getElementId(), toolNum, businessUnit, screenName);
            GtCustomData customData = new GtCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setGtCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setBusinessUnit(businessUnit);
                customData.setToolNum(toolNum);
                customData.setScreenName(screenName);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("GT", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            customDataList.add(customData);
        }
        success = customElementDao.saveOrUpdateObjects(customDataList);
        return success;
    }

    public boolean saveIpCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long ipsn, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            IpCustomData customDataOld = customElementDao.getAlreadyIpSavedDataForElement(elementData.getElementId(), ipsn, businessUnit);
            IpCustomData customData = new IpCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null && customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setIpCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setBusinessUnit(businessUnit);
                customData.setIpsn(ipsn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("IP", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public boolean saveRiCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, long risn, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            RiCustomData customDataOld = customElementDao.getAlreadyRiSavedDataForElement(elementData.getElementId(), risn, businessUnit, screenName);
            RiCustomData customData = new RiCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null && customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setRiCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
                customData.setScreenName(screenName);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setBusinessUnit(businessUnit);
                customData.setScreenName(screenName);
                customData.setRisn(risn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("RI", businessUnit, elementData.getMemoText(), 0l);
                customData.setTextMtsn(mtsn);
            } else {
                customData.setTextMtsn(elementData.getTextMtsn());
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public void initNewCustomRecord(GUiCustomRecords customRecord, String moduleName, long moduleFk, long moduleRev) {
        customRecord.setRevision(1);
        customRecord.setRStatus("A");
        customRecord.setEnableCustomDataCapture("F");   //Default
        customRecord.setModuleName(moduleName);
        customRecord.setModuleFk(moduleFk);
        customRecord.setModuleRev(moduleRev);
    }

    @Transactional
    public FindCustomElementsResponseDTO findCutomElements(FindCustomElementsRequestDTO request) throws SQLException {
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<GUiElements> customElements = customElementDao.findCustomElements(
                session, request.getLabel(), request.getElementType(), businessUnits,
                request.getAppliesToOperation(), request.getAppliesToNC(), request.getAppliesToRI(), request.getAppliesToIP(),
                request.getAppliesToCH(), request.getAppliesToCA(), request.getAppliesToAM(), request.getAppliesToDM(), request.getAppliesToGT(),
                request.getAppliesToSR(), request.getAppliesToAPQ(),request.getAppliesToRSK(), request.getAppliesToFME(), request.getAppliesToCM(), request.getAppliesToSN(),
		request.getAppliesToFleetManagement(), request.getDataCaptureLevel(), request.isIsFromDataSegmentQuery(), request.getMachineCapable(),
                request.getForEventType(), request.getForEventBusinessUnit(), request.getRStatus());
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : customElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        response.setCustomElements(customElementsDto);
        return response;
    }

    public CustomElementResponseDTO getElementByPk(CustomElementGetByPkDTO request) throws SQLException {
        CustomElementResponseDTO response = new CustomElementResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        CustomElementDTO customElement = new CustomElementDTO();
        String[] propertiesToIgnore = {"attributes"};
        PropertyHelper.copyProperties(uiElement, customElement, propertiesToIgnore);
        if(uiElement.getAttributes() != null){
            Clob clobObject = uiElement.getAttributes();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            customElement.setAttributes(clobString);
        }
        response.setCustomElement(customElement);
        return response;
    }

    @Transactional
    public CustomElementCreateResponseDTO createOrUpdateCustomElement(CustomElementCreateRequestDTO request) throws SQLException, IOException{
        CustomElementCreateResponseDTO response = new CustomElementCreateResponseDTO();
        String errorMsg = validateInputsForCustomElements(request);
        if (Strings.isBlank(errorMsg)) {
            this.saveElement(request, response);
        } else {
            response.setMessage(errorMsg);
        }
        return response;
    }

    public String validateInputsForCustomElements(CustomElementCreateRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        if ("recordAsset".equals(request.getElementType())) {
            if (!Strings.isBlank(request.getAssetFamily())) {
                GtToolFamily toolFamily = gtToolFamilyDAO.getGtToolFamily(request.getAssetFamily(),"A", businessUnitList);
                if(toolFamily == null) {
                    return "PLEASE_ENTER_A_VALID_ASSET_FAMILY";
                }
            }
            if (!Strings.isBlank(request.getAssetNumber())) {
                GtMasterRequestDTO masterRequestDTO = new GtMasterRequestDTO();
                masterRequestDTO.setToolNum(request.getAssetNumber());
                masterRequestDTO.setRStatus("A");
                List<GtMaster> gtMasterList = gtMasterDAO.getGtMaster(businessUnitList, masterRequestDTO);
                if(gtMasterList == null || gtMasterList.isEmpty()) {
                    return "PLEASE_ENTER_A_VALID_ASSET_NUMBER";
                }
            }
        }

        return null;
    }

    public CustomElementDeleteReactivateResponseDTO deleteCustomElement(CustomElementDeleteReactivateRequestDTO request) throws Exception{
        CustomElementDeleteReactivateResponseDTO response = new CustomElementDeleteReactivateResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        if(uiElement == null){
            response.setMessage("ELEMENT_NOT_FOUND");
        } else{
            boolean success = deleteOrReactivateCustomElement(uiElement, "I", request.getLoginId());
            response.setSuccess(success);
        }
        return response;
    }


    public boolean isReceiverDataSegmentEligibleForReactivation(GUiElements uiElement) throws Exception {
        FindCustomElementsRequestDTO requestDTO = new FindCustomElementsRequestDTO();
        requestDTO.setRStatus("A");
        requestDTO.setBusinessUnit(uiElement.getBusinessUnit());
        requestDTO.setElementType(uiElement.getElementType());
        requestDTO.setAppliesToRI("T");
        FindCustomElementsResponseDTO customDataResponse = findCutomElements(requestDTO);
        ObjectMapper objectMapper = new ObjectMapper();
        Clob clob = uiElement.getAttributes();
        String uiElementAttributesString = clob.getSubString(1, (int) clob.length());
        JsonNode uiElementAttributes = objectMapper.readTree(uiElementAttributesString);
        String uiElementReceiverField = uiElementAttributes.get("receiverInterfaceField").asText();
        for( CustomElementDTO customElement : customDataResponse.getCustomElements()) {
            JsonNode attributes = objectMapper.readTree(customElement.getAttributes());
            if(uiElementReceiverField.equals(attributes.get("receiverInterfaceField").asText())) {
                return false;
            }
        }
        return true;
    }

    @Transactional
    public CustomElementDeleteReactivateResponseDTO reactivateCustomElement(CustomElementDeleteReactivateRequestDTO request) throws Exception{
        CustomElementDeleteReactivateResponseDTO response = new CustomElementDeleteReactivateResponseDTO();
        GUiElements uiElement = customElementDao.getUiElementByPk(request.getGUiElementsPk());
        if(uiElement == null){
            response.setMessage("ELEMENT_NOT_FOUND");
        }  else if("receiverInterface".equals(uiElement.getElementType()) && !isReceiverDataSegmentEligibleForReactivation(uiElement)) {
            response.setMessage("DATA_SEGMENT_REACTIVATION_NOT_ALLOWED");
        } else{
            boolean success = deleteOrReactivateCustomElement(uiElement, "A", request.getLoginId());
            response.setSuccess(success);
        }
        return response;
    }

    private boolean deleteOrReactivateCustomElement(GUiElements uiElement, String rStatus, String loginId) {
        //Don't updateRelation existing record. Insert new row with incremented revision instead
        GUiElements newUiElement = new GUiElements();
        String[] propertiesToIgnore = { "GUiElementsPk" };
        PropertyHelper.copyProperties(uiElement, newUiElement, propertiesToIgnore);
        newUiElement.setRevision(newUiElement.getRevision() + 1);
        newUiElement.setRStatus(rStatus);
        newUiElement.setWhoModified(loginId);
        newUiElement.setDateModified(dateUtils.getCurrentUTCDate());
        boolean success = customElementDao.createCustomElement(newUiElement, null);
        return success;
    }


    public DataSegmentAuditTrailDTO getSegmentAuditTrail(CustomElementAuditTrailRequestDTO request) throws SQLException {
        DataSegmentAuditTrailDTO response = new DataSegmentAuditTrailDTO();
        List<GUiElements> customElements = customElementDao.getSegmentAuditTrail(request.getElementId());
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : customElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        response.setCustomElements(customElementsDto);
        return response;
    }

    public CaCustomDataGetResponseDTO getCaCustomElementsData(CaCustomDataGetRequestDTO request) throws SQLException{
        CaCustomDataGetResponseDTO response = new CaCustomDataGetResponseDTO();
        if(request.getElementId()!= null && !request.getElementId().isEmpty()) {
            List<Long> elementIdList = request.getElementId();
            List<CaCustomData> savedData = customElementDao.getCaCustomElementsData(request.getCasn(), request.getCaLetter(), request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public CustomElementSaveResponseDTO saveCaCustomData(CaCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveCaCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getCasn(), req.getCaLetter(), req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveCaCustomElementData(List<CaCustomElementDataDTO> elementDataList, String whoModified, long caSn, String caLetter, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(CaCustomElementDataDTO elementData : elementDataList){
            CaCustomData customDataOld = customElementDao.getAlreadyCaSavedDataForElement(elementData.getElementId(), caSn, caLetter, screenName, businessUnit);
            CaCustomData customData = new CaCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                && (!elementData.isIsMemoTextChanged())
                && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null && customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setCaCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                if(elementData.isCarryForwardData()) {
                    customData.setScreenName("popup");
                } else {
                    customData.setScreenName(screenName);
                }
                customData.setBusinessUnit(businessUnit);
                customData.setCasn(caSn);
                customData.setCaLetter(caLetter);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("CA", businessUnit, elementData.getMemoText(), 0L);
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public GetCustomElementsResponseDTO getCustomElementsByPkList(GetCustomElementRequestDTO request) throws SQLException{
        GetCustomElementsResponseDTO response = new GetCustomElementsResponseDTO();
        List<GUiElements> elements = customElementDao.getAllElementsByPk(request.getCustomElementPkList());
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : elements){
            CustomElementDTO customElementDto = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElementDto, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElementDto.setAttributes(clobString);
            }
            customElementsDto.add(customElementDto);
        }
        response.setElements(customElementsDto);
        return response;
    }

    public CreateOperationTimeLapseResponseDTO saveOrUpdateOperationTimeLapseData(CreateOperationTimeLapseRequestDTO req) throws SQLException, Exception{
        CreateOperationTimeLapseResponseDTO response = new CreateOperationTimeLapseResponseDTO();
        List<OperationTimeLapseData> operationTimeLapseDataList = req.getTimeLapseEventData();
        customElementDao.saveOrUpdateObjects(operationTimeLapseDataList);
        List<OperationTimeLapseData> tempOperationTimeLapseDataList = customElementDao.getOperationTimeLapseList(operationTimeLapseDataList.get(0).getgOperationPk(), operationTimeLapseDataList.get(0).getgUiElementPk()
                , operationTimeLapseDataList.get(0).getModulePk());
        if(tempOperationTimeLapseDataList != null) {
            response.setTimeLapseEventData(tempOperationTimeLapseDataList);
        }
        return response;
    }

    public CreateOperationTimeLapseResponseDTO getOperationTimeLapse(GetOperationTimeLapseRequestDTO req) throws SQLException, Exception{
        CreateOperationTimeLapseResponseDTO response = new CreateOperationTimeLapseResponseDTO();
        List<OperationTimeLapseData> operationTimeLapseDataList = customElementDao.getOperationTimeLapseList(req.getgOperationPk(),req.getgUiElementPk(), req.getModulePk());
        if(operationTimeLapseDataList == null || operationTimeLapseDataList.isEmpty()) {
            //For old data, there is no value populated in modulePk column, therefore if there is no pk specific data then need to fetch data with null in modulePk
            operationTimeLapseDataList = customElementDao.getOperationTimeLapseList(req.getgOperationPk(), req.getgUiElementPk(), null);
        }

        //Sometimes operation gets cloned to plan record and that cloned operationPk does not correspond to the previously set time lapse element's opCodeCollectionPk
        //find these inconsistenceis and update with proper value
        updateOperationTimeLapseDataWithUpdatedOpCollection(req, operationTimeLapseDataList);


        response.setTimeLapseEventData(operationTimeLapseDataList);
        return response;
    }

    private void updateOperationTimeLapseDataWithUpdatedOpCollection(GetOperationTimeLapseRequestDTO req, List<OperationTimeLapseData> operationTimeLapseDataList) {
        RoutingOpRequestDTO routingOpReq = new RoutingOpRequestDTO();
        routingOpReq.setPlanNumber(req.getPlanNumber());
        routingOpReq.setPlanRevision(req.getPlanRevision());
        routingOpReq.setBusinessUnit(req.getBusinessUnit());
        List<GOperation> operationList = routingCodeService.getRoutingOpCodes(routingOpReq).getOperationList();
        List<OperationTimeLapseData> toBeUpdatedTimeLapseData = new ArrayList<>();
        if(operationTimeLapseDataList != null && !operationTimeLapseDataList.isEmpty() && !operationList.isEmpty()) {
            for(OperationTimeLapseData timeLapseData : operationTimeLapseDataList) {
                GOperation collectedOperation = operationList.stream().filter(record -> record.getGOperationPk() == timeLapseData.getOperationCodeCollectionPk())
                        .findAny().orElse(null);
                if(collectedOperation == null) {
                    //the operationCodeCollectionPk which was initially set is not in the allowed operation list
                    //need to find the corresponding cloned operation
                    GOperation previousOperation = operationDAO.getOperation(timeLapseData.getOperationCodeCollectionPk());
                    if(previousOperation != null) {
                        GOperation correspondingCloendOp = operationList.stream().filter(record -> record.getOperationCode().equals(previousOperation.getOperationCode()))
                                .findFirst().orElse(null);
                        if(correspondingCloendOp != null) {
                            timeLapseData.setOperationCodeCollectionPk(correspondingCloendOp.getGOperationPk());
                            toBeUpdatedTimeLapseData.add(timeLapseData);
                        }
                    }
                }
            }
            if(!toBeUpdatedTimeLapseData.isEmpty()) {
                customElementDao.saveOrUpdateObjects(toBeUpdatedTimeLapseData);
            }
        }
    }

    public GetCustomDataCalcRunTimeDataForSnResponseDTO getCustomDataCalcRunTimeDataForSn(GetCustomDataCalcRunTimeDataForSnRequestDTO req) throws SQLException {
        GetCustomDataCalcRunTimeDataForSnResponseDTO response = new GetCustomDataCalcRunTimeDataForSnResponseDTO();
        SnCustDataCalcHist customData = customElementDao.getSnCustDataCalcHist(req.getSnsn(), req.getElementId(), req.getBusinessUnit(),
                req.getSnTransHistSnsn(), req.getBatchNumber());
        if(customData != null) {
            SnCustDataCalcHistDTO responseDto = new SnCustDataCalcHistDTO();
            String[] propertiesToIgnore = {"customDataCalc"};
            PropertyHelper.copyProperties(customData, responseDto, propertiesToIgnore);
            Clob clobObject = customData.getCustomDataCalc();
            if(clobObject != null) {
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                responseDto.setCustomDataCalc(clobString);
            }
            response.setCustomData(responseDto);
        } else {
            response.setCustomData(null);
        }
        return response;
    }

    public SaveCustomDataCalcRunTimeForSnResponseDTO saveCustomDataCalcRunTimeDataForSn(SaveCustomDataCalcRunTimeForSnRequestDTO req) throws SQLException {
        SaveCustomDataCalcRunTimeForSnResponseDTO response = new SaveCustomDataCalcRunTimeForSnResponseDTO();
        SnCustDataCalcHistDTO dto = req.getSnCustDataCalc();
        SnCustDataCalcHist newSnCustDataCalcRecord = new SnCustDataCalcHist();
        String[] propertiesToIgnore = {"snCustDataCalcHistPk", "whoModified", "dateModified", "revision", "customDataCalc"};
        PropertyHelper.copyProperties(dto, newSnCustDataCalcRecord, propertiesToIgnore);
        newSnCustDataCalcRecord.setWhoModified(userInfo.getLoginId());
        newSnCustDataCalcRecord.setDateModified(dateUtils.getCurrentUTCDate());
        newSnCustDataCalcRecord.setRevision(dto.getRevision()+1);
        newSnCustDataCalcRecord.setSnCustDataCalcHistPk(0);
        SnCustDataCalcHist savedSnCustData = customElementDao.saveSnCustDataCalcHist(newSnCustDataCalcRecord, dto.getCustomDataCalc());
        if(savedSnCustData != null) {
            SnCustDataCalcHistDTO responseDto = new SnCustDataCalcHistDTO();
            String[] ignoredProperties = {"customDataCalc"};
            PropertyHelper.copyProperties(savedSnCustData, responseDto, ignoredProperties);
            Clob clobObject = savedSnCustData.getCustomDataCalc();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            responseDto.setCustomDataCalc(clobString);
            response.setSnCustDataCalc(responseDto);
        } else {
            response.setSnCustDataCalc(null);
        }
        return response;
    }

    private void updateAttributeForTimeLapseEvent(GUiElements element) throws SQLException, IOException {
        Clob clob = element.getAttributes();
        String jsonString = clob.getSubString(1, (int) clob.length());
        ObjectMapper mapper = new ObjectMapper();
        List<TimeLapseEventAttributesDTO> rows = mapper.readValue(jsonString, mapper.getTypeFactory().constructCollectionType(List.class, TimeLapseEventAttributesDTO.class));
        if (rows.size() > 1) {
            TimeLapseEventAttributesDTO timeLapseDataRow = rows.get(1);
            timeLapseDataRow.setElementsPk(element.getGUiElementsPk());
            timeLapseDataRow.setElementId(element.getElementId());
            String attributes = mapper.writeValueAsString(rows);
            customElementDao.saveOrUpdateGUiElement(element, attributes);
        }
    }

    public void copyOperationTimeLapseEventData(List<GOperation> oldOperationList, List<GOperation> newOperationList) throws SQLException {
        List<OperationTimeLapseData> timeLapseDataToSave = new ArrayList<>();
        for(int i=0 ;i<oldOperationList.size();i++) {
            GOperation oldOperationRecord = oldOperationList.get(i);
            GOperation newOperationRecord = newOperationList.get(i);
            if(oldOperationRecord != null && newOperationRecord != null) {
                CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                customElementRequest.setModuleFk(oldOperationRecord.getGOperationPk());
                customElementRequest.setModuleRev(oldOperationRecord.getRevision());
                customElementRequest.setModuleName("SN");
                CustomElementGetResponseDTO customElementsForOldOperation = getElementsByCustomRecord(customElementRequest);
                List<CustomElementDTO> timeLapseElements = customElementsForOldOperation.getElements()
                        .stream().filter(e -> "timeLapseEvent".equals(e.getElementType()))
                        .collect(Collectors.toList());
                if(timeLapseElements.size() > 0) {
                    for(CustomElementDTO element : timeLapseElements) {
                        List<OperationTimeLapseData> originalTimeLapseData = customElementDao.getOperationTimeLapseList(oldOperationRecord.getGOperationPk(),
                                element.getGUiElementsPk(), oldOperationRecord.getRevision());
                        List<OperationTimeLapseData> copiedTimeLapseData = new ArrayList<>();
                        for (int j = 0; j < originalTimeLapseData.size(); j++) {
                            OperationTimeLapseData originalItem = originalTimeLapseData.get(j);
                            OperationTimeLapseData newItem = new OperationTimeLapseData();
                            BeanUtils.copyProperties(originalItem, newItem);
                            newItem.setOperationTimeLapseDataPk(0);
                            newItem.setgOperationPk(newOperationRecord.getGOperationPk());
                            if(j == 0) { // DateTime Row
                                for(int k=0; k<oldOperationList.size(); k++) {
                                    if(oldOperationList.get(k).getGOperationPk() == originalItem.getOperationCodeCollectionPk()){
                                        newItem.setOperationCodeCollectionPk(newOperationList.get(k).getGOperationPk());
                                        break;
                                    }
                                }
                            }
                            else {
                                newItem.setOperationCodeCollectionPk(newOperationRecord.getGOperationPk());
                            }
                            copiedTimeLapseData.add(newItem);
                        }
                        timeLapseDataToSave.addAll(copiedTimeLapseData);
                    }
                }
            }
        }

        customElementDao.saveOrUpdateObjects(timeLapseDataToSave);
    }

    public CustomElementGetSaveDataForMultipleStepsResponseDTO getSnCustomElementsDataForMultipleSteps(CustomElementGetSaveDataForMultipleStepsRequestDTO request) throws SQLException{
        CustomElementGetSaveDataForMultipleStepsResponseDTO response = new CustomElementGetSaveDataForMultipleStepsResponseDTO();
        if(request.getRequestDtos() != null && request.getRequestDtos().size() > 0) {
            List<StepCustomElementSaveDataDTO> stepsCustomElementData = new ArrayList<>();
            for(CustomElementGetSaveDataRequestDTO reqDto : request.getRequestDtos()) {
                List<Long> elementIdList = reqDto.getElementId();
                List<SnCustomData> savedData = customElementDao.getSnCustomElementsDataAll(reqDto.getModuleSn(), reqDto.getSnTransHistSn(), elementIdList, request.getBusinessUnit(), null, reqDto.getrStatus());
                List<SnAssetCustomData> availableRecordAssetData = getAssetCustomDataIfAvailable(elementIdList, savedData);
                StepCustomElementSaveDataDTO stepDto = new StepCustomElementSaveDataDTO();
                stepDto.setStepSn(reqDto.getModuleSn());
                stepDto.setCustomElementData(savedData);
                if(availableRecordAssetData != null && !availableRecordAssetData.isEmpty()) {
                    stepDto.setAssetCustomData(availableRecordAssetData);
                }
                stepsCustomElementData.add(stepDto);
            }
            response.setStepsCustomElementsData(stepsCustomElementData);
        }
        return response;
    }

    public SrCustomDataGetResponseDTO getSrCustomElementsData(SrCustomDataGetRequestDTO request) throws SQLException{
        SrCustomDataGetResponseDTO response = new SrCustomDataGetResponseDTO();
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            List<Long> elementIdList = request.getElementIdList();
            List<SrCustomData> savedData = customElementDao.getSrCustomElementsData(request.getVnumber(),
                    request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public CustomElementSaveResponseDTO saveSrCustomData(SrCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveSrCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getVnumber(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveSrCustomElementData(List<NcCustomElementDataDTO> elementDataList, String whoModified, String vnumber,
                                           String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(NcCustomElementDataDTO elementData : elementDataList){
            SrCustomData srCustomDataOld = customElementDao.getAlreadySrSavedDataForElement(elementData.getElementId(), vnumber,
                    screenName, businessUnit);
            SrCustomData srCustomData = new SrCustomData();
            if(srCustomDataOld != null) {
                if(!isSrCustomDataModified(srCustomDataOld, elementData)) {
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(srCustomDataOld, srCustomData);
                srCustomData.setSrCustomDataPk(0);
                srCustomData.setRevision(srCustomData.getRevision() + 1);
            } else {
                srCustomData.setRevision(1);
                srCustomData.setElementId(elementData.getElementId());
                srCustomData.setGUiElementsFk(elementData.getGUiElementsFk());
                srCustomData.setScreenName(screenName);
                srCustomData.setBusinessUnit(businessUnit);
                srCustomData.setVnumber(vnumber);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("SR", businessUnit, elementData.getMemoText(), 0L);
                srCustomData.setTextMtsn(mtsn);
            }
            srCustomData.setTextValue(elementData.getTextValue());
            srCustomData.setNumberValue(elementData.getNumberValue());
            srCustomData.setDateValue(elementData.getDateValue());
            srCustomData.setAttachmentGrp(elementData.getAttachmentGrp());
            srCustomData.setStartTime(elementData.getStartTime());
            srCustomData.setEndTime(elementData.getEndTime());
            srCustomData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            srCustomData.setWhoModified(whoModified);
            srCustomData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(srCustomData);
        }
        return success;
    }

    public GetGUiAssetSpecDataResponseDTO getGUiAssetSpecData(GetGUiAssetSpecDataRequestDTO request) {
        GetGUiAssetSpecDataResponseDTO response = new GetGUiAssetSpecDataResponseDTO();
        if(request.getGUiCustomRecordsPk() != 0 && request.getGUiElementsId() != 0) {
            List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(request.getGUiCustomRecordsPk(), request.getGUiElementsId(),
                    request.getScreenName());
            response.setAssetSpecData(assetSpecData);
        }
        return response;
    }

    private boolean isSrCustomDataModified(SrCustomData srCustomDataOld, NcCustomElementDataDTO elementData) {
        boolean respone = true;
        if(StringHelper.areEqual(srCustomDataOld.getTextValue(), elementData.getTextValue())
                && TipUtils.bigDecimalEqual(srCustomDataOld.getNumberValue(), elementData.getNumberValue())
                && TipUtils.longEqual(srCustomDataOld.getTextMtsn(), elementData.getTextMtsn())
                && TipUtils.longEqual(srCustomDataOld.getAttachmentGrp(), elementData.getAttachmentGrp())
                && TipUtils.dateEqual(srCustomDataOld.getStartTime(), elementData.getStartTime())
                && TipUtils.dateEqual(srCustomDataOld.getEndTime(), elementData.getEndTime())
                && TipUtils.longEqual(srCustomDataOld.getElapsedTime(), elementData.getElapsedTime())
                && (!elementData.isIsMemoTextChanged())
                && TipUtils.dateEqual(srCustomDataOld.getDateValue(), elementData.getDateValue())) {
            respone = false;
        }
        return respone;
    }

    public ApqCustomDataGetResponseDTO getApqCustomElementsData(ApqCustomDataGetRequestDTO request) throws SQLException{
        ApqCustomDataGetResponseDTO response = new ApqCustomDataGetResponseDTO();
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            List<Long> elementIdList = request.getElementIdList();
            List<ApqCustomData> savedData = customElementDao.getApqCustomElementsData(request.getApqsn(),
                    request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public RskCustomDataGetResponseDTO getRskCustomElementsData(RskCustomDataGetRequestDTO request) throws SQLException{
        RskCustomDataGetResponseDTO response = new RskCustomDataGetResponseDTO();
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            List<Long> elementIdList = request.getElementIdList();
            List<RskCustomData> savedData = customElementDao.getRskCustomElementsData(request.getRsksn(),
                    request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public FmeCustomDataGetResponseDTO getFmeCustomElementsData(FmeCustomDataGetRequestDTO request) throws SQLException{
        FmeCustomDataGetResponseDTO response = new FmeCustomDataGetResponseDTO();
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            List<Long> elementIdList = request.getElementIdList();
            List<FmeCustomData> savedData = customElementDao.getFmeCustomElementsData(request.getFmesn(),
                    request.getScreenName(), elementIdList, request.getBusinessUnit());
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public CustomElementSaveResponseDTO saveApqCustomData(ApqCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveApqCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getApqsn(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveApqCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long apqsn,
                                           String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList) {
            ApqCustomData customDataOld = customElementDao.getAlreadyApqSavedDataForElement(elementData.getElementId(), apqsn,
                    screenName, businessUnit);
            ApqCustomData customData = new ApqCustomData();
            if(customDataOld != null) {
                if(!isCustomDataModified(customDataOld, elementData)) {
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setApqCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setApqsn(apqsn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("APQ", businessUnit, elementData.getMemoText(), 0L);
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }


    public CustomElementSaveResponseDTO saveRskCustomData(RskCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveRskCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getRsksn(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveRskCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long rsksn,
                                            String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList) {
            RskCustomData customDataOld = customElementDao.getAlreadyRskSavedDataForElement(elementData.getElementId(), rsksn,
                    screenName, businessUnit);
            RskCustomData customData = new RskCustomData();
            if(customDataOld != null) {
                if(!isCustomDataModified(customDataOld, elementData)) {
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setRskCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setRsksn(rsksn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("RSK", businessUnit, elementData.getMemoText(), 0L);
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public CustomElementSaveResponseDTO saveFmeCustomData(FmeCustomDataSaveRequestDTO req) throws SQLException, Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveFmeCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getFmesn(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveFmeCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long fmesn,
                                            String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList) {
            FmeCustomData customDataOld = customElementDao.getAlreadyFmeSavedDataForElement(elementData.getElementId(), fmesn,
                    screenName, businessUnit);
            FmeCustomData customData = new FmeCustomData();
            if(customDataOld != null) {
                if(!isCustomDataModified(customDataOld, elementData)) {
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setFmeCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setFmesn(fmesn);
            }
            //Starts--------actual data attributes
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("FME", businessUnit, elementData.getMemoText(), 0L);
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            //End-----------actual data attributes

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    private boolean isCustomDataModified(CustomData customDataOld, CustomElementDataDTO elementData) {
        boolean respone = true;
        if(StringHelper.areEqual(customDataOld.getTextValue(), elementData.getTextValue())
                && TipUtils.bigDecimalEqual(customDataOld.getNumberValue(), elementData.getNumberValue())
                && TipUtils.longEqual(customDataOld.getTextMtsn(), elementData.getTextMtsn())
                && TipUtils.longEqual(customDataOld.getAttachmentGrp(), elementData.getAttachmentGrp())
                && TipUtils.dateEqual(customDataOld.getStartTime(), elementData.getStartTime())
                && TipUtils.dateEqual(customDataOld.getEndTime(), elementData.getEndTime())
                && TipUtils.longEqual(customDataOld.getElapsedTime(), elementData.getElapsedTime())
                && (!elementData.isIsMemoTextChanged())
                && TipUtils.dateEqual(customDataOld.getDateValue(), elementData.getDateValue())) {
            respone = false;
        }
        return respone;
    }

    public CustomElementGetResponseDTO getCustomElementsWithoutDrawerElements(CustomElementGetResponseDTO customElementResponse, String screenName, String drawerView, String typeCode, long typeRev, String businessUnit) {
        List<CustomElementDTO> customElements = customElementResponse.getElements();
        CustomElementGetResponseDTO customElementResponseWithElementsFromUiConfig = new CustomElementGetResponseDTO();

        List<Long> excludeCustom = null;
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(screenName, typeCode, typeRev, businessUnit);

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName(drawerView);
            excludeCustom = reportService.getCustomId(excludeView);
        }

        if (excludeCustom != null && !excludeCustom.isEmpty() && customElements != null && !customElements.isEmpty()) {
            List<Long> finalExcludeCustom = excludeCustom;
            List<CustomElementDTO> elist = customElements.stream().filter(cr -> (finalExcludeCustom.contains(cr.getElementId()))).collect(Collectors.toList());
            if (elist != null) {
                customElements.removeAll(elist);
            }
        }

        customElementResponseWithElementsFromUiConfig.setElements(customElements);
        customElementResponseWithElementsFromUiConfig.setCustomRecordDetail(customElementResponse.getCustomRecordDetail());

        return customElementResponseWithElementsFromUiConfig;
    }

    public ItemMasterCustomDataGetResponseDTO getItemMasterCustomElementData(CustomDataGetRequestDTO request) throws SQLException{
        ItemMasterCustomDataGetResponseDTO response = new ItemMasterCustomDataGetResponseDTO();
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty()) {
            List<Long> elementIdList = request.getElementIdList();
            List<ImCustomData> savedData = new ArrayList<>();
            if(!elementIdList.isEmpty()) {
                savedData = customElementDao.getImCustomElementData(request.getModuleSn(), request.getScreenName(), elementIdList, request.getBusinessUnit());
            }
            response.setCustomElementsData(savedData);
        }
        return response;
    }

    public CustomElementSaveResponseDTO saveImCustomData(CustomDataSaveRequestDTO req) throws Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty()) {
            success = this.saveImCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getModuleSn(), req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveImCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long gitemMasterPk, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        Date now = dateUtils.getCurrentUTCDate();
        for(CustomElementDataDTO elementData : elementDataList){
            ImCustomData customDataOld = (ImCustomData) customElementDao.getAlreadySaveCustomData(elementData.getElementId(), gitemMasterPk, businessUnit, screenName,"IM_CUSTOM_DATA", "G_ITEM_MASTER_PK", ImCustomData.class);
            ImCustomData customData = new ImCustomData();
            if(customDataOld != null) {
                if((StringHelper.isNullorEmpty(customDataOld.getTextValue())? StringHelper.isNullorEmpty(elementData.getTextValue()) : customDataOld.getTextValue().equals(elementData.getTextValue()))
                        && ((customDataOld.getNumberValue() == null) ? (elementData.getNumberValue() == null) : (customDataOld.getNumberValue().compareTo(elementData.getNumberValue()) == 0))
                        && ((customDataOld.getTextMtsn()== 0) ? (elementData.getTextMtsn() == 0) : customDataOld.getTextMtsn() == elementData.getTextMtsn())
                        && ((customDataOld.getAttachmentGrp()== 0) ? (elementData.getAttachmentGrp() == 0) : customDataOld.getAttachmentGrp() == elementData.getAttachmentGrp())
                        && ((customDataOld.getStartTime() == null) ? (elementData.getStartTime() == null) : (elementData.getStartTime() != null) && (customDataOld.getStartTime().compareTo(elementData.getStartTime()) == 0))
                        && ((customDataOld.getEndTime()== null) ? (elementData.getEndTime() == null) : (elementData.getEndTime() != null) && (customDataOld.getEndTime().compareTo(elementData.getEndTime()) == 0))
                        && ((customDataOld.getElapsedTime()== null) ? (elementData.getElapsedTime() == null) : (customDataOld.getElapsedTime().compareTo(elementData.getElapsedTime()) == 0))
                        && (!elementData.isIsMemoTextChanged())
                        && ((customDataOld.getDateValue() == null) ? (elementData.getDateValue() == null) : (elementData.getDateValue() != null && customDataOld.getDateValue().compareTo(elementData.getDateValue()) == 0))){
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                String[] ignoredPropertiesList = {"imCustomDataPk", "textValue", "numberValue", "dateValue", "attachmentGrp", "startTime", "endTime", "elapsedTime"};
                BeanUtils.copyProperties(customDataOld, customData, ignoredPropertiesList);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setGItemMasterPk(gitemMasterPk);
            }
            if(elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("G", businessUnit, elementData.getMemoText(), customData.getTextMtsn());
                customData.setTextMtsn(mtsn);
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            customData.setDocRevision(elementData.getDocRevision());
            customData.setWhoModified(whoModified);
            customData.setDateModified(now);
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public NcCustomElementDataDTO flowItemMasterElementValueToModuleRecord(CustomElementDTO element, ImCustomData imCustomData, String moduleType) throws Exception {
        NcCustomElementDataDTO elementData = new NcCustomElementDataDTO();
        elementData.setElementId(element.getElementId());
        elementData.setGUiElementsFk(element.getGUiElementsPk());
        switch (element.getElementType()) {
            case "input":
            case "checkbox":
            case "dropdown":
            case "radiogroup":
            case "receiverInterface":
                elementData.setTextValue(imCustomData.getTextValue());
                break;
            case "number":
                elementData.setNumberValue(imCustomData.getNumberValue());
                break;
            case "date":
            case "datetime":
            case "datetimewithstamp":
                elementData.setDateValue(imCustomData.getDateValue());
                break;
            case "textarea":
            case "attachmentbarWithTextarea":
                elementData.setTextMtsn(memosDAO.copyMemo("G", imCustomData.getTextMtsn(), imCustomData.getBusinessUnit(), moduleType, element.getBusinessUnit()));
                if(imCustomData.getAttachmentGrp() != 0) {
                    elementData.setAttachmentGrp(attachmentsDAO.copyAttachmentGroup("G", imCustomData.getAttachmentGrp(), imCustomData.getBusinessUnit(), moduleType, element.getBusinessUnit()));
                }
                break;
            case "timeControlled":
                elementData.setElapsedTime(imCustomData.getElapsedTime());
                elementData.setStartTime(imCustomData.getStartTime());
                elementData.setEndTime(imCustomData.getEndTime());
                break;
            default:
                break;
        }
        return elementData;
    }

    public void copyOperationTimeLapseDataFromPreviousRecToUpdatedRec(Map<Long, Long> previousModulePkToUpdatedModulePk, List<Long> previousModulePks) {
        if(previousModulePks != null && !previousModulePks.isEmpty() && previousModulePkToUpdatedModulePk != null && !previousModulePkToUpdatedModulePk.isEmpty()) {
            List<Long> updatedModulePks = previousModulePkToUpdatedModulePk.values().stream().collect(Collectors.toList());
            //adding updatedPks also to prevent duplicate record being inserted
            previousModulePks.addAll(updatedModulePks);
            List<OperationTimeLapseData> operationTimeLapseDataList = customElementDao.getTimeLapseOperationDataByModulePkList(previousModulePks);
            List<Long> alreadyInsertedModulePks = operationTimeLapseDataList.stream().map(record -> record.getModulePk()).collect(Collectors.toList());
            if(operationTimeLapseDataList != null && !operationTimeLapseDataList.isEmpty()) {
                List<OperationTimeLapseData> updatedTimeLapseDataList = new ArrayList<>();
                String[] ignoredProperties = {"operationTimeLapseDataPk", "modulePk"};

                for(OperationTimeLapseData operationTimeLapseData : operationTimeLapseDataList) {
                    //If we already have time lapse setup for the specific module record, then do not need to copy again
                    if(!updatedModulePks.contains(operationTimeLapseData.getModulePk()) && !alreadyInsertedModulePks.contains(previousModulePkToUpdatedModulePk.get(operationTimeLapseData.getModulePk()))) {
                        OperationTimeLapseData newTimeLapseData = new OperationTimeLapseData();
                        BeanUtils.copyProperties(operationTimeLapseData, newTimeLapseData, ignoredProperties);
                        newTimeLapseData.setModulePk(previousModulePkToUpdatedModulePk.get(operationTimeLapseData.getModulePk()));
                        updatedTimeLapseDataList.add(newTimeLapseData);
                    }
                }
                customElementDao.saveOrUpdateObjects(updatedTimeLapseDataList);
            }
        }
    }

    public DeletePieceDataResponseDTO deleteSnPieceData(DeletePieceDataRequestDTO req) throws SQLException, Exception {
        DeletePieceDataResponseDTO response = new DeletePieceDataResponseDTO();
        boolean success = true;
        if (req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && req.getElementId() != null && !req.getElementId().isEmpty()) {
            List<Long> elementIdList = req.getElementId();
            Long pieceSequence = null;
            if (req.getCustomElementsData().get(0).getPieceSequence() != null) {
                pieceSequence = req.getCustomElementsData().get(0).getPieceSequence();
            }

            List<SnCustomData> savedDatafromDb = customElementDao.getSnCustomElementsPieceData(req.getModuleSn(), elementIdList, req.getBatchNumber(), req.getCustomElementsData().get(0).getSerialNum(), pieceSequence, req.getBusinessUnit(), req.getScreenName());
            if (savedDatafromDb != null) {
                for (SnCustomData record : savedDatafromDb) {
                    SnCustomData snCustomData = new SnCustomData();
                    BeanUtils.copyProperties(record, snCustomData);
                    snCustomData.setSnCustomDataPk(0);
                    snCustomData.setrStatus("I");
                    snCustomData.setRevision(snCustomData.getRevision() + 1);
                    success = customElementDao.saveOrUpdateCustomData(snCustomData);
                }
            }
        }
        response.setSuccess(success);
        return response;
    }

    public CustomElementsRelDTO getCustomElementsRelData(
            String type,
            long moduleFk,
            long typeRevForCustomRecord,
            long typeRevForUiLayout,
            String moduleName,
            List<String> uiScreenNames,
            String businessUnit) throws SQLException {


        CustomElementsRelDTO resp = new CustomElementsRelDTO();
        CustomElementGetRequestDTO customElementGetReq = new  CustomElementGetRequestDTO(moduleFk, typeRevForCustomRecord, moduleName, null, 0, businessUnit);
        CustomElementGetResponseDTO customElementGetResp = getElementsByCustomRecord(null, customElementGetReq);

        List<GUiLayout> gUiLayouts = uiLayoutDAO.getUILayoutList(type, typeRevForUiLayout, uiScreenNames, businessUnit);
        List<GUiLayoutDTO> gUiLayoutDTOS = new ArrayList<>();
        for (GUiLayout gUiLayout : gUiLayouts) {
            GUiLayoutDTO dto = new GUiLayoutDTO();
            PropertyHelper.copyProperties(gUiLayout, dto);
            if (!isNull(gUiLayout.getLayout())) {
                Clob clobObject = gUiLayout.getLayout();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                dto.setLayout(clobString);
            }
            gUiLayoutDTOS.add(dto);
        }

        resp.setgUiLayoutList(gUiLayoutDTOS);
        resp.setCustomElements(customElementGetResp.getElements());
        resp.setgUiCustomRecords(customElementGetResp.getCustomRecordDetail());
        resp.setgUiRecordsToElementsList(customElementGetResp.getgUiRecordsToElements());
        return resp;
    }

    private Class<? extends CustomData> getCustomDataClass(String moduleName) {
        if ("CM".equals(moduleName)) {
            return CmCustomData.class;
        } else if ("IM".equals(moduleName)) {
            return ImCustomData.class;
        } else if ("NC".equals(moduleName)) {
            return NcCustomData.class;
        }
        return null;
    }

    public GenericCustomDataGetResponseDTO getGenericCustomElementsData(GenericCustomDataGetRequestDTO request) {
        Class<? extends CustomData> className = getCustomDataClass(request.getModuleName());
        GenericCustomDataGetResponseDTO response = new GenericCustomDataGetResponseDTO();
        if(className == null) {
            throw new IllegalArgumentException("The module name " + request.getModuleName() + " is not supported by generic method for fetching custom data generically.");
        }
        if(request.getElementIdList() != null && !request.getElementIdList().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            List<Long> elementIdList = request.getElementIdList();
            response.setCustomElementsData(customElementDao.getCustomElementsData(className, request.getModuleSn(),
                    request.getScreenName(), elementIdList, request.getBusinessUnit(), request.isFromAuditTrail()));
        }
        return response;
    }

    public CustomElementSaveResponseDTO saveCmCustomData(CustomDataSaveRequestDTO req) throws Exception{
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        boolean success = true;
        if(req.getCustomElementsData() != null && !req.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(req.getScreenName())) {
            success = this.saveCmCustomElementData(req.getCustomElementsData(), req.getLoginId(), req.getModuleSn(),
                    req.getScreenName(), req.getBusinessUnit());
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveCmCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, long moduleSn,
                                            String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for(CustomElementDataDTO elementData : elementDataList) {
            CmCustomData customData = new CmCustomData();
            CmCustomData customDataOld = customElementDao.getAlreadySavedDataForElement(CmCustomData.class, elementData.getElementId(), moduleSn,
                    screenName, businessUnit);
            if(customDataOld != null) {
                if(!isCustomDataModified(customDataOld, elementData)) {
                    //skip the iteration without saving data if data is not being modified
                    continue;
                }
                BeanUtils.copyProperties(customDataOld, customData);
                customData.setCmCustomDataPk(0);
                customData.setRevision(customData.getRevision() + 1);
            } else {
                customData.setRevision(1);
                customData.setElementId(elementData.getElementId());
                customData.setGUiElementsFk(elementData.getGUiElementsFk());
                customData.setScreenName(screenName);
                customData.setBusinessUnit(businessUnit);
                customData.setSn(moduleSn);
            }
            setDataAttributesOfCustomData(customData, elementData, "CM", businessUnit);

            customData.setWhoModified(whoModified);
            customData.setDateModified(dateUtils.getCurrentUTCDate());
            success = customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    private void setDataAttributesOfCustomData(CmCustomData customData, CustomElementDataDTO elementData, String moduleType, String businessUnit) {
        if(elementData.isIsMemoTextChanged()) {
            long mtsn = memoService.saveMemo(moduleType, businessUnit, elementData.getMemoText(), 0L);
            customData.setTextMtsn(mtsn);
        }
        customData.setTextValue(elementData.getTextValue());
        customData.setNumberValue(elementData.getNumberValue());
        customData.setDateValue(elementData.getDateValue());
        customData.setAttachmentGrp(elementData.getAttachmentGrp());
        customData.setStartTime(elementData.getStartTime());
        customData.setEndTime(elementData.getEndTime());
        customData.setElapsedTime(elementData.getElapsedTime());
    }

    public CustomElementSaveResponseDTO saveCustomElementDataForTraceableConfig(CustomElementTraceableConfigReqDTO request) throws Exception {
        boolean success = true;
        CustomElementSaveResponseDTO response = new CustomElementSaveResponseDTO();
        if (request.getCustomElementsData() != null && !request.getCustomElementsData().isEmpty() && !StringHelper.isNullorEmpty(request.getScreenName())) {
            success =  this.saveUpperLevelCustomElementData(
                    request.getCustomElementsData(),
                    request.getLoginId(),
                    request.getUlsn(),
                    request.getUlRev(),
                    request.getScreenName(),
                    request.getBusinessUnit()
            );
        }
        response.setSuccess(success);
        return response;
    }

    public boolean saveUpperLevelCustomElementData(List<CustomElementDataDTO> elementDataList, String whoModified, Long ulsn,
                                                   BigDecimal ulRev, String screenName, String businessUnit) throws Exception {
        boolean success = true;
        for (CustomElementDataDTO elementData : elementDataList) {
            TraceableCustomData customData = new TraceableCustomData();
            customData.setUlsn(ulsn);
            customData.setUlRev(ulRev);
            customData.setScreenName(screenName);
            customData.setBusinessUnit(businessUnit);
            customData.setWhoModified(whoModified);
            customData.setElementId(elementData.getElementId());
            customData.setGUiElementsFk(elementData.getGUiElementsFk());
            customData.setDateModified(dateUtils.getCurrentUTCDate());

            // Actual data attributes
            if (elementData.isIsMemoTextChanged()) {
                long mtsn = memoService.saveMemo("SN", businessUnit, elementData.getMemoText(), 0L);
                customData.setTextMtsn(mtsn);
            } else {
                customData.setTextMtsn(elementData.getTextMtsn());
            }
            customData.setTextValue(elementData.getTextValue());
            customData.setNumberValue(elementData.getNumberValue());
            customData.setDateValue(elementData.getDateValue());
            customData.setAttachmentGrp(elementData.getAttachmentGrp());
            customData.setStartTime(elementData.getStartTime());
            customData.setEndTime(elementData.getEndTime());
            customData.setElapsedTime(elementData.getElapsedTime());
            success &= customElementDao.saveOrUpdateCustomData(customData);
        }
        return success;
    }

    public TraceableConfigCustomDataResponseDTO getSavedCustomElementDataForTraceableConfig(TraceableConfigCustomDataRequestDTO request) throws Exception {
        // Upper level Custom Data
        TraceableConfigCustomDataResponseDTO response = new TraceableConfigCustomDataResponseDTO();
        List<TraceableCustomData> upperLevelCustomData = customElementDao.getTraceableConfigCustomData(
                request.getUlsn(),
                request.getUlRev(),
                request.getBusinessUnit(),
                request.getUpperLevelElementIdList(),
                true
        );
        response.setCustomElementsData(upperLevelCustomData);

        // Lower level Custom Data
        TcGetResponseDTO tcGetResponseDTO = traceableConfigurationListService.getTraceableConfiguration(new TcGetLowerRequestDTO(request.getUlsn(), request.getrStatus()));
        List<LowerLevelResponseDTO> lowerLevelList = tcGetResponseDTO.getLowerConfigurationList();
        if (lowerLevelList != null) {
            setCustomElementDataInLowerLevelList(request.getUlsn(), request.getUlRev(), request.getBusinessUnit(), request.getLowerLevelElementIdList(), lowerLevelList);
        }
        response.setLowerLevelList(lowerLevelList);

        return response;
    }

    public void setCustomElementDataInLowerLevelList(Long ulsn, BigDecimal ulRev, String businessUnit,
                                                     List<Long> elementIdList, List<LowerLevelResponseDTO> lowerLevelList) {

        List<TraceableCustomData> lowerLevelCustomData = customElementDao.getTraceableConfigCustomData(
                ulsn,
                ulRev,
                businessUnit,
                elementIdList,
                false
        );
        Map<String, TraceableCustomData> lowerLevelToCustomDataMap = new HashMap<>();
        for (TraceableCustomData customData : lowerLevelCustomData) {
            lowerLevelToCustomDataMap.put(customData.getLlsn() + "+" + customData.getElementId(), customData);
        }
        for (LowerLevelResponseDTO lowerLevel : lowerLevelList) {
            lowerLevel.setCustomElementDataMap(new HashMap<>());
            for (Long elementId : elementIdList) {
                TraceableCustomData customData = lowerLevelToCustomDataMap.get(lowerLevel.getLlsn() + "+" + elementId);
                if (isNull(customData)) {
                    customData = new TraceableCustomData();
                }
                lowerLevel.getCustomElementDataMap().put(elementId, customData);
            }
        }
    }

    @Transactional
    public FindCustomElementsResponseDTO findCutomElementsPagination(FindCustomElementsRequestDTO request) throws SQLException {
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> businessUnits;
        if(request.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        
        // Default loadOptions if null
        Map<String, String> loadOptions = request.getLoadOptions();
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }
        
        // Call the paginated DAO method
        Map<Long, List<GUiElements>> resultMap = customElementDao.findCustomElementsPagination(
                session, request.getLabel(), request.getElementType(), businessUnits,
                request.getAppliesToOperation(), request.getAppliesToNC(), request.getAppliesToRI(), request.getAppliesToIP(),
                request.getAppliesToCH(), request.getAppliesToCA(), request.getAppliesToAM(), request.getAppliesToDM(), request.getAppliesToGT(),
                request.getAppliesToSR(), request.getAppliesToAPQ(),request.getAppliesToRSK(), request.getAppliesToFME(), request.getAppliesToCM(), request.getAppliesToSN(),
                request.getAppliesToFleetManagement(), request.getDataCaptureLevel(), request.isIsFromDataSegmentQuery(), request.getMachineCapable(),
                request.getForEventType(), request.getForEventBusinessUnit(), request.getRStatus(), loadOptions, request.getExportingData());
        
        // Extract total count and result list from the map (following DMDocumentService pattern)
        List<GUiElements> customElements = new ArrayList<>();
        Long totalCount = 0L;
        if (!resultMap.isEmpty()) {
            Map.Entry<Long, List<GUiElements>> entry = resultMap.entrySet().iterator().next();
            totalCount = entry.getKey();
            customElements = entry.getValue();
        }
        response.setTotalCount(totalCount);
        
        // Convert entities to DTOs
        List<CustomElementDTO> customElementsDto = new ArrayList<>();
        for(GUiElements element : customElements){
            CustomElementDTO customElement = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            PropertyHelper.copyProperties(element, customElement, propertiesToIgnore);
            if(element.getAttributes() != null){
                Clob clobObject = element.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                customElement.setAttributes(clobString);
            }
            customElementsDto.add(customElement);
        }
        response.setCustomElements(customElementsDto);
        return response;
    }

    /**
     * Extracts the element value from SnCustomData and converts it to a string.
     * Checks multiple value fields (textValue, numberValue, dateValue, etc.) and returns the first non-null value.
     *
     * @param snCustomData The custom data record
     * @return The element value as a string, or null if all values are null
     */
    private String extractElementValueAsString(SnCustomData snCustomData) {
        // Check textValue first (most common)
        if (snCustomData.getTextValue() != null) {
            return snCustomData.getTextValue();
        }

        // Check numberValue
        if (snCustomData.getNumberValue() != null) {
            return snCustomData.getNumberValue().toString();
        }

        // Check dateValue
        if (snCustomData.getDateValue() != null) {
            return snCustomData.getDateValue().toString();
        }

        // Note: startTime is NOT checked here as it's specific to timeControlled elements
        // and is handled separately in saveCustomDataSummaries()

        // No value found
        return null;
    }

    /**
     * Determines the data type based on the element type from G_UI_ELEMENTS.
     * Matches the logic in database script o251008b.sql.
     *
     * @param gUiElement The UI element definition
     * @return The data type (date, datetime, number, string)
     */
    private String determineDataType(GUiElements gUiElement) {
        if (gUiElement == null) {
            return "string"; // Default
        }

        String elementType = gUiElement.getElementType();
        if ("date".equals(elementType)) {
            return "date";
        }
        if ("datetime".equals(elementType)) {
            return "datetime";
        }
        if ("number".equals(elementType) || "customDataCalculation".equals(elementType)) {
            return "number";
        }
        // Default to string for all other types
        return "string";
    }

    /**
     * Extracts the duration value from the element's attributes JSON.
     * For timeControlled elements, duration is stored in attributes.
     *
     * @param gUiElement The UI element
     * @return The duration value as a string, or null if not found
     */
    private String extractDurationFromAttributes(GUiElements gUiElement) {
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                JsonObject jsonObject = new Gson().fromJson(attributesJson, JsonObject.class);
                if (jsonObject != null && jsonObject.has("duration")) {
                    return jsonObject.get("duration").getAsString();
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - return null
            System.err.println("Error extracting duration from attributes: " + e.getMessage());
        }
        return null;
    }

    /**
     * Extracts the assetInputType from the element's attributes JSON.
     *
     * @param gUiElement The UI element
     * @return The assetInputType value, or "undefined" if not found
     */
    private String extractAssetInputType(GUiElements gUiElement) {
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                JsonObject jsonObject = new Gson().fromJson(attributesJson, JsonObject.class);
                if (jsonObject != null && jsonObject.has("assetInputType")) {
                    return jsonObject.get("assetInputType").getAsString();
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - default to undefined
            System.err.println("Error extracting assetInputType: " + e.getMessage());
        }
        return "undefined";
    }

    /**
     * Extracts a mapping of groupNo to groupName from the element's attributes JSON.
     *
     * @param gUiElement The UI element
     * @return Map of groupNo to groupName
     */
    private Map<Long, String> extractGroupNoToNameMap(GUiElements gUiElement) {
        Map<Long, String> groupMap = new HashMap<>();
        try {
            if (gUiElement.getAttributes() != null) {
                String attributesJson = gUiElement.getAttributes().getSubString(1, (int) gUiElement.getAttributes().length());
                JsonObject jsonObject = new Gson().fromJson(attributesJson, JsonObject.class);
                if (jsonObject != null && jsonObject.has("recordAssetGroupsGrid")) {
                    JsonArray groupsArray = jsonObject.getAsJsonArray("recordAssetGroupsGrid");
                    for (int i = 0; i < groupsArray.size(); i++) {
                        JsonObject groupObj = groupsArray.get(i).getAsJsonObject();
                        if (groupObj.has("groupNo") && groupObj.has("groupName")) {
                            long groupNo = groupObj.get("groupNo").getAsLong();
                            String groupName = groupObj.get("groupName").getAsString();
                            groupMap.put(groupNo, groupName);
                        }
                    }
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - return empty map
            System.err.println("Error extracting group mappings: " + e.getMessage());
        }
        return groupMap;
    }

    /**
     * Saves all custom data to SN_CUSTOM_DATA_SUMMARY table at the end of the save operation.
     * This method processes all element types except excluded types (sectionHeader, textarea, etc.).
     *
     * @param elementDataList List of custom element data being saved
     * @param businessUnit The business unit
     * @param moduleSn The serial number system number (operation step)
     * @param batchNumber The batch number
     * @param workOrder The work order number
     * @param operationPk The operation PK (G_OPERATION_PK)
     * @param opCodeRevision The operation code revision (from parent method parameter)
     */
    private void saveCustomDataSummaries(List<SnCustomElementDataDTO> elementDataList, String businessUnit,
                                          long moduleSn, String batchNumber, String workOrder, long operationPk, long opCodeRevision) {
        try {
            for (SnCustomElementDataDTO elementData : elementDataList) {
                // Get element metadata
                GUiElements gUiElement = customElementDao.getUiElementByElementId(elementData.getElementId());
                if (gUiElement == null) {
                    continue; // Skip if element not found
                }

                String elementType = gUiElement.getElementType();

                // Skip element types that should not be saved to summary table
                if ("sectionHeader".equals(elementType) || "textarea".equals(elementType) ||
                    "attachmentbarWithTextarea".equals(elementType) || "spcDataEntry".equals(elementType)) {
                    continue;
                }

                // Only process operation-level elements (DATA_CAPTURE_LEVEL = 'O')
                if (!"O".equals(gUiElement.getDataCaptureLevel())) {
                    continue;
                }

                // Get the saved custom data record
                SnCustomData snCustomData = customElementDao.getAlreadySnSavedDataForElement(
                        elementData.getElementId(), moduleSn, elementData.getSerialNum(),
                        businessUnit, null, batchNumber, elementData.getPieceSequence());

                if (snCustomData == null) {
                    continue; // Skip if custom data not found
                }

                // Process different element types
                if ("timeControlled".equals(elementType)) {
                    // For timeControlled elements, save START_TIME, END_TIME, DURATION, and TIME_DURATION
                    // TIME_DURATION stores the element label for identification (matching WorkOrderService pattern)
                    workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                            "timeDuration", "Time Duration", gUiElement.getLabel(), "string");

                    if (snCustomData.getStartTime() != null) {
                        String startTimeStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(snCustomData.getStartTime());
                        workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "startTime", "Start Time", startTimeStr, "datetime");
                    }
                    if (snCustomData.getEndTime() != null) {
                        String endTimeStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(snCustomData.getEndTime());
                        workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "endTime", "End Time", endTimeStr, "datetime");
                    }

                    // DURATION comes from element's ATTRIBUTES JSON (not elapsedTime field)
                    String duration = extractDurationFromAttributes(gUiElement);
                    if (duration != null && !duration.isEmpty()) {
                        workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                "duration", "Duration", duration, "number");
                    }

                } else if ("recordAsset".equals(elementType)) {
                    // For recordAsset elements, check assetInputType
                    String assetInputType = extractAssetInputType(gUiElement);

                    if ("undefined".equals(assetInputType) || assetInputType == null) {
                        // Undefined type: Value is stored in TEXT_VALUE, not in SN_ASSET_CUSTOM_DATA
                        String textValue = snCustomData.getTextValue();
                        workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                String.valueOf(elementData.getElementId()), gUiElement.getLabel(),
                                textValue != null ? textValue : "", "string");
                    } else {
                        // Grouped type (assetNumber/assetFamily): Get values from SN_ASSET_CUSTOM_DATA
                        List<SnAssetCustomData> assetDataList = shopFloorDAO.getSnAssetCustomDataBySnCustomDataPk(snCustomData.getSnCustomDataPk());
                        if (assetDataList != null && !assetDataList.isEmpty()) {
                            Map<Long, String> groupNoToNameMap = extractGroupNoToNameMap(gUiElement);
                            for (SnAssetCustomData assetData : assetDataList) {
                                String groupName = groupNoToNameMap.get(assetData.getGroupNo());
                                if (groupName != null) {
                                    String elementId = elementData.getElementId() + "_" + groupName.replace(" ", "_");
                                    String assetValue = assetData.getAssetValue() != null ? assetData.getAssetValue() : "";
                                    String displayName = gUiElement.getLabel() + " - " + groupName;
                                    workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                                            elementId, displayName, assetValue, "string");
                                }
                            }
                        }
                    }

                } else if ("timeLapseEvent".equals(elementType)) {
                    // For timeLapseEvent elements, call specialized method with gOperationPk and gUiElementPk
                    updateTimeLapseEventSummaries(businessUnit, moduleSn, batchNumber, workOrder, operationPk, gUiElement.getGUiElementsPk(), opCodeRevision);

                } else {
                    // For other element types, save single value
                    String elementValue = extractElementValueAsString(snCustomData);
                    String dataType = determineDataType(gUiElement);  // Determine based on element type
                    String displayName = gUiElement.getLabel();

                    workOrderDAO.upsertCustomDataSummaryValue(businessUnit, moduleSn, batchNumber,
                            String.valueOf(elementData.getElementId()), displayName, elementValue, dataType);
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - summary updates are not critical
            System.err.println("Error saving custom data summaries: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Updates TIME_LAPSE_WARNING and TIME_LAPSE_EXPIRATION_DATE summary entries
     * when a timeLapseEvent element is saved.
     * Finds the linked dateTime element and uses its value to calculate warning/expiration dates.
     *
     * @param businessUnit The business unit
     * @param snsn The serial number system number (operation step)
     * @param batchNumber The batch number
     * @param workOrder The work order number
     * @param gOperationPk The operation PK (G_OPERATION_PK, not G_OPERATION_HIST_PK)
     * @param gUiElementPk The UI element PK (G_UI_ELEMENTS_PK, not element ID)
     * @param opCodeRevision The operation code revision (passed from parent)
     */
    private void updateTimeLapseEventSummaries(String businessUnit, long snsn, String batchNumber,
                                                String workOrder, long gOperationPk, long gUiElementPk, long opCodeRevision) {
        try {
            // opCodeRevision is passed as parameter - no database fetch needed

            // Get the timeLapseEvent element definition
            GUiElements timeLapseElement = customElementDao.getUiElementByPk(gUiElementPk);
            if (timeLapseElement == null || !"timeLapseEvent".equals(timeLapseElement.getElementType())) {
                return;
            }

            // Use the existing ShopFloorService.getTimeLapseOperationData() method
            // This properly handles the datetime element being at a different step than the timeLapseEvent
            TimeLapseOperationDataRequestDTO request = new TimeLapseOperationDataRequestDTO(
                gOperationPk,
                gUiElementPk,
                workOrder,
                opCodeRevision,
                snsn,
                null,  // screenName
                businessUnit
            );

            TimeLapseOperationDataResponseDTO response;
            try {
                response = shopFloorService.getTimeLapseOperationData(request);
            } catch (SQLException e) {
                System.err.println("Error calling getTimeLapseOperationData: " + e.getMessage());
                return;
            }

            // Get completion date directly from response (already calculated with correct step context)
            Date completionDate = response.getCompletionDate();
            if (completionDate == null) {
                return; // No completion date value found
            }

            // Extract warnMinutes and maxDuration from timeLapseEvent attributes
            // Attributes are stored as a JSON array with elementId, warnMinutes, and maxDuration fields
            String warnMinutesStr = null;
            String maxDurationStr = null;
            try {
                if (timeLapseElement.getAttributes() != null) {
                    String attributesJson = timeLapseElement.getAttributes().getSubString(1,
                            (int) timeLapseElement.getAttributes().length());
                    JsonArray jsonArray = new Gson().fromJson(attributesJson, JsonArray.class);
                    if (jsonArray != null) {
                        // Find the row that matches this timeLapseEvent element ID
                        for (int i = 0; i < jsonArray.size(); i++) {
                            JsonObject row = jsonArray.get(i).getAsJsonObject();
                            if (row.has("elementId")) {
                                long rowElementId = row.get("elementId").getAsLong();
                                if (rowElementId == gUiElementPk) {
                                    // Found the matching row, extract warnMinutes and maxDuration
                                    if (row.has("warnMinutes") && !row.get("warnMinutes").isJsonNull()) {
                                        warnMinutesStr = row.get("warnMinutes").getAsString();
                                    }
                                    if (row.has("maxDuration") && !row.get("maxDuration").isJsonNull()) {
                                        maxDurationStr = row.get("maxDuration").getAsString();
                                    }
                                    break;
                                }
                            }
                        }
                    }
                }
            } catch (Exception e) {
                System.err.println("Error parsing timeLapseEvent attributes: " + e.getMessage());
                return;
            }

            // Calculate and update TIME_LAPSE_WARNING
            if (warnMinutesStr != null && !warnMinutesStr.trim().isEmpty()) {
                try {
                    int warnMinutes = Integer.parseInt(warnMinutesStr);
                    Calendar cal = Calendar.getInstance();
                    cal.setTime(completionDate);
                    cal.add(Calendar.MINUTE, warnMinutes);
                    Date warningDate = cal.getTime();
                    String warningDateStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(warningDate);
                    workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                            "timeLapseWarning", "Time Lapse Warning", warningDateStr, "datetime");
                } catch (NumberFormatException e) {
                    System.err.println("Invalid warnMinutes value: " + warnMinutesStr);
                }
            }

            // Calculate and update TIME_LAPSE_EXPIRATION_DATE
            if (maxDurationStr != null && !maxDurationStr.trim().isEmpty()) {
                try {
                    int maxDuration = Integer.parseInt(maxDurationStr);
                    Calendar cal = Calendar.getInstance();
                    cal.setTime(completionDate);
                    cal.add(Calendar.MINUTE, maxDuration);
                    Date expirationDate = cal.getTime();
                    String expirationDateStr = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(expirationDate);
                    workOrderDAO.upsertCustomDataSummaryValue(businessUnit, snsn, batchNumber,
                            "timeLapseExpirationDate", "Time Lapse Expiration Date", expirationDateStr, "datetime");
                } catch (NumberFormatException e) {
                    System.err.println("Invalid maxDuration value: " + maxDurationStr);
                }
            }
        } catch (Exception e) {
            // Log error but don't throw - timeLapse updates are not critical
            System.err.println("Error updating timeLapseEvent summaries: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
