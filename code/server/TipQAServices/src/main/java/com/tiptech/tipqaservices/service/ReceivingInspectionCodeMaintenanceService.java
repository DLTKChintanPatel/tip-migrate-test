// LINT_TAG 20DD0420576CB84DE23331047213287DCDD714E121B95923573092AA16147CD0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiCommCritDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.RiFirstArticleDAO;
import com.tiptech.tipqadatamodel.dao.RiMasterDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SrReceiverDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.RiClauseToCrit;
import com.tiptech.tipqadatamodel.domain.RiClauseToCritExt;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCommToCrit;
import com.tiptech.tipqadatamodel.domain.RiCommToCritExt;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiFirstRcptHist;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCritExt;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CreateOrUpdateRICommonDTO;
import com.tiptech.tipqadatamodel.dto.CreateOrUpdateRISpecificDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.GetDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiClauseToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiClauseToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiPartGrpToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiPartGrpToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionAttachmentReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionNonconformanceInformationReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionPurchasingDetailReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionReceivingLotResultReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionTraceableElementsReportDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseToCommonCrit;
import com.tiptech.tipqadatamodel.dto.RiClauseToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCommodityToCommonDTO;
import com.tiptech.tipqadatamodel.dto.RiCommodityToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCommonCritUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiCommonCritUsageResponse;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiResultDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiSaveUpdateDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiTransactRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiTransactResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiGetDefaultCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiMasterQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.RiMasterQueryResultRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiPartGrpToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPgrpToComCritDTO;
import com.tiptech.tipqadatamodel.dto.RiReportFullPODetailsDTO;
import com.tiptech.tipqadatamodel.dto.RiReportMemoTextAttListDTO;
import com.tiptech.tipqadatamodel.dto.RiReportToolNumberDTO;
import com.tiptech.tipqadatamodel.dto.RiUpdateDefaultCritRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListPartition;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.QIFValidator;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.QIFCriteriaDataDTO;
import com.tiptech.tipqaservices.dto.QIFTraceabilityDataDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiFirstRcptSkipLotSampleListRequestDTO;
import com.tiptech.tipqaservices.dto.RiFirstReceiptHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RiReportCriteriaDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelListRequestDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritUsageResponse;
import com.tiptech.tipqaservices.dto.RiSpecCritUsageResponseListDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveMultipleRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.UploadRiCriteriaResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.w3c.dom.Document;
import org.xml.sax.InputSource;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.StringReader;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Service(value = "ReceivingInspectionCodeMaintenanceService")
@Transactional
@Scope("singleton")
public class ReceivingInspectionCodeMaintenanceService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;

    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;

    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;

    @Autowired
    private GClassCodeDAO gClassCodeDAO;

    @Autowired
    private RiCriteriaDAO riCriteriaDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private SpcService spcService;

    @Autowired
    private GManufacturerDAO gManufacturerDAO;

//    @Autowired
//    private ReceivingDAO receivingDAO;

//    @Autowired
//    private UserInfo userInfo;
//

    @Autowired
    private ValidationService validationService;

    @Autowired
    private RiCommCritDAO riCommCritDAO;

    @Autowired
    private RiFirstArticleDAO riFirstArticleDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private CriteriaDAO criteriaDAO;

    @Autowired
    private RiMasterDAO riMasterDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private RiSetupDAO riSetupDao;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private RiRecordDAO  riRecordDAO;

    @Autowired
    private SrReceiverDAO  srReceiverDAO;

    @Autowired
    private QIFService qifService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private SpcDAO spcDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private GOperationStatusDAO operationStatusDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DMDocumentService dmDocumentService;

    public RiCommonCritListResponseDTO getRiCommonCriteriaQueryResult(RiCommonCritQueryRequestDTO request) {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.isIncludeChildBu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRiCommCritList(riCommCritDAO.getRiCommonCriteriaList(request.getCritCode(), request.getCritDesc(), request.getClassification(), request.getRevisedDateFrom(), request.getRevisedDateTo(),
                request.getRevisedBy(), request.getSkillLevel(), request.getAccountabilityType(), businessUnitList, request.getMachineDataDeviceId()));
        return response;
    }



    public CriteriaDetailDropDownInfoResponseDTO getRiCritDetailDropDownInfo(){
        CriteriaDetailDropDownInfoResponseDTO response = new CriteriaDetailDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(businessUnitList));
        response.setDefectLocationList(defectLocationDAO.getDefectLocations("RI", businessUnitList));
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(userInfo.getBusinessUnit(),"",""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(userInfo.getBusinessUnit(), "RI"));
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", "RI","T", businessUnitList));
        return response;
    }

    public SaveDeleteRiCommonCritRequestDTO saveDeleteRiCommonCriteria(SaveDeleteRiCommonCritRequestDTO request) throws Exception, Throwable {
        List<String> businessUnitList =  businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
//        RiSetup riSetup = receivingDAO.getRiSetup( request.getBusinessUnit() ).getRiSetup();
        RiCommCrit requestData = request.getCritRecord();
        RiCommCrit riCriteria = null;
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        long riCriteriaPk = 0;
        long critSn = 0;
        RiCommCritHist maxRevCritHist = null;
        if(request.isIsDeleting()){
            List<String> bu = businessUnitService.getBusinessUnitList(requestData.getBusinessUnit());
            if (canDeleteRiCommonCritList(requestData.getCritCode(),bu)) {
                riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), requestData.getBusinessUnit());
                riCommCritDAO.deleteRiCommonCriteria(riCriteria);
            } else {
                request.setMessage("ACTIVE_RELATION_CRITERIA_DELETE_WARNING");
                return request;
            }
        }
        else if(request.isIsUpdating()){
            riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), requestData.getBusinessUnit());
            if(!isNull(riCriteria)){
                riCriteriaPk = riCriteria.getRiCommCritPk();
                requestData.setCritRev(riCriteria.getCritRev()+1);
            }
            else{
                request.setMessage("RI_COMMON_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            if(!request.isIsReactivating()){
                riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), businessUnitList);
                if(!isNull(riCriteria)){
                    request.setMessage("ACTIVE_RI_COMM_CRIT_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return request;
                }
                else{
                    maxRevCritHist = riCommCritDAO.getRiCommonCriteriaHistRecord(requestData.getCritCode(), requestData.getBusinessUnit());
                    if(!isNull(maxRevCritHist)){
                        request.setMessage("DEACTIVE_RI_COMM_CRIT_EXIST");
                        request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                        org.springframework.beans.BeanUtils.copyProperties(maxRevCritHist, riCriteria, PropertyHelper.getNullPropertyNames(maxRevCritHist));
//                        request.setCritRecord(riCriteria);
                        return request;
                    }
                }
            }
            else{
                maxRevCritHist = riCommCritDAO.getRiCommonCriteriaHistRecord(requestData.getCritCode(), requestData.getBusinessUnit());
                if(request.getUseHistory()){
                    org.springframework.beans.BeanUtils.copyProperties(maxRevCritHist, requestData, PropertyHelper.getNullPropertyNames(maxRevCritHist));
                    if (maxRevCritHist.getInstMtsn() != null && !maxRevCritHist.getInstMtsn().equals(0L)) {
                        String htmlText = memoService.getMemoText(new MemoRequestDTO("RI", "A", maxRevCritHist.getInstMtsn()), requestData.getBusinessUnit(), true).getMemoHtml();
                        long instMtsnNew = memoService.saveMemoHtml("RI", requestData.getBusinessUnit(), htmlText, 0L);
                        requestData.setInstMtsn(instMtsnNew);
                    }
                }
            }

            riCriteria = new RiCommCrit();
        }

        if(riCriteria != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            org.springframework.beans.BeanUtils.copyProperties(requestData, riCriteria);

            if(riCriteriaPk != 0){
                riCriteria.setRiCommCritPk(riCriteriaPk);
            }
            if(critSn != 0){
                riCriteria.setCritSn(critSn);
            }

            if(!isNull(riCriteria.getIsInstTextRevised()) && riCriteria.getIsInstTextRevised().equals("T")){
                long instMtsn = memoService.saveMemoHtml("RI", riCriteria.getBusinessUnit(), riCriteria.getInstText(), riCriteria.getInstMtsn());
                riCriteria.setInstMtsn(instMtsn);
            }

            RiSetup riSetup = riSetupDao.getSiConfig(requestData.getBusinessUnit());
            riCriteria.setCritDate(now);
            riCriteria.setWhoModified(userInfo.getLoginId());
            long instMtsnHist = 0;
            if(riCriteria.getInstMtsn() == null){
                riCriteria.setInstMtsn(0L);
            } else {
                instMtsnHist = memoService.copyMemoForHistRecord("RI", riCriteria.getBusinessUnit(), riCriteria.getInstMtsn());
            }

            if("F".equals(riSetup.getReqCritApproval())){
                riCriteria.setDateApproved(now);
                riCriteria.setCritStatus("A");
                riCriteria.setApprovedBy("system");
                riCriteria.setIsApprovedByModified("F");
            } else if(!isNull(riCriteria.getIsApprovedByModified()) && riCriteria.getIsApprovedByModified().equals("T")) {
                riCriteria.setDateApproved(now);
                riCriteria.setCritStatus("A");
                riCriteria.setApprovedBy(userInfo.getLoginId());
                riCriteria.setIsApprovedByModified("F");
            } else {
                riCriteria.setDateApproved(null);
                riCriteria.setCritStatus("W");
                riCriteria.setApprovedBy(null);
            }

            if(request.isIsCreating() || request.isIsReactivating()){
                if(request.isIsReactivating()){
                    riCriteria.setCritRev(maxRevCritHist.getCritRev() + 1);
                }
                else{
                    riCriteria.setCritRev(1L);
                }
            }

            //spc criteria creation
            if("A".equals(riCriteria.getCritStatus())) {
                if (!isNull(riCriteria.getSpcCritSn()) && "V".equals(riCriteria.getMeasurementType()) && "T".equals(riCriteria.getMeasurementReq())) {
                    SpcCommCrit spcCriteria = new SpcCommCrit();
                    boolean isNew = riCriteria.getSpcCritSn() == -1;
                    if (isNew) {
                        spcCriteria = new SpcCommCrit();
                    } else {
                        spcCriteria = spcDAO.getComCriteria(requestData.getBusinessUnit(), riCriteria.getSpcCritSn());
                        if (isNull(spcCriteria)) {
                            spcCriteria = new SpcCommCrit();
                            isNew = true;
                        }
                    }
                    String[] excluded = {"spcCommCritPk", "critSn", "instMtsn", "attachmentGrp", "critRev"};
                    copyProperties(riCriteria, spcCriteria, excluded);
                    if (riCriteria.getCritRev() != null) {
                        spcCriteria.setCritRev(riCriteria.getCritRev());
                    } else {
                        spcCriteria.setCritRev(1);
                    }
                    riCriteria.setSpcCritSn(spcService.createRiSpcComCriteria(spcCriteria, isNew, request.getTransactionDate()));
                } else if (!isNull(riCriteria.getSpcCritSn()) && riCriteria.getSpcCritSn() == -1) {
                    riCriteria.setSpcCritSn(null);
                }
            }

            if(request.isIsCreating() || request.isIsReactivating()){
                riCommCritDAO.saveRiCommonCriteriaAndHist(riCriteria, true, request.getRequiredToolsList(), instMtsnHist);
            } else if(request.isIsUpdating() || request.isIsReactivating()){
                riCommCritDAO.saveRiCommonCriteriaAndHist(riCriteria, false, request.getRequiredToolsList(), instMtsnHist);
            }
            riCriteria.setIsInstTextRevised("F");

            request.setCritRecord(riCriteria);

            if(request.getCustomElement() != null) {
                CustomElementCreateResponseDTO customElementSaveResponse = customDataCaptureService.createOrUpdateCustomElement(request.getCustomElement());
                EnableCustomDataCaptureRequestDTO customDataCaptureRequestDTO = new EnableCustomDataCaptureRequestDTO();
                customDataCaptureRequestDTO.setEnableDataCapture(false);
                customDataCaptureRequestDTO.setModuleFk(riCriteria.getRiCommCritPk());
                customDataCaptureRequestDTO.setModuleRev(riCriteria.getCritRev());
                customDataCaptureRequestDTO.setModuleName("RIC");
                customDataCaptureRequestDTO.setLoginId(userInfo.getLoginId());
                List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
                ElementSpecificDataDTO elementSpec = new ElementSpecificDataDTO();
                elementSpec.setElementId(customElementSaveResponse.getElement().getElementId());
                elementSpec.setIsRequired("T");
                elementSpecData.add(elementSpec);
                customDataCaptureRequestDTO.setElementSpecData(elementSpecData);
                customDataCaptureRequestDTO.setScreenName("riCommonCriteriaDetail");
                customDataCaptureRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                customDataCaptureService.updateRecordsToElementsRelation(customDataCaptureRequestDTO);
            }
        }

        return request;
    }

    public RiCommonCritUsageListResponseDTO getRiCommonCriteriaUsageList(CriteriaBaseRequestDTO request){
        RiCommonCritUsageListResponseDTO response = new RiCommonCritUsageListResponseDTO();
        List<RiCommonCritUsageResponse> resultList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        List<Object[]> objectArrayList =  riCommCritDAO.getCommonCritUsageList(request.getCritCode(), businessUnitList);
        for(Object[] record: objectArrayList){
            RiCommonCritUsageResponse element = new RiCommonCritUsageResponse();
            element.setCritType(!isNull(record[0]) ? (record[0] instanceof Character ? String.valueOf((char)record[0]) : (String)record[0]) : null);
            element.setCritCode((String)record[1]);
            element.setDescription((String)record[3]);
            element.setDsiplayOrder(record[4] != null ?((Number)record[4]).longValue() : null);
            element.setBusinessUnit((String)record[5]);
            element.setWarehouse((String)record[6]);
            switch(element.getCritType()){
                case "C":
                    element.setCommodityCode((String)record[2]);
                    break;
                case "P":
                    element.setPartGroup((String)record[2]);
                    break;
                case "Q":
                    element.setClauseId((String)record[2]);
                    break;
                default:
                        throw new IllegalStateException( "Unsupported crit type :" + element.getCritType() );
            }
            resultList.add(element);
        }

        response.setCommonCritUsageList(resultList);
        return response;
    }

    public RiCommonCritListResponseDTO getRiCommCritHistoryList(CriteriaBaseRequestDTO request) throws Exception {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();
        List<RiCommCritHist> historyList = riCommCritDAO.getRiCommonCriteriaHistoryList(request.getCritCode(), request.getBusinessUnit());
        response.setRiCommCritHistList(historyList);
        return response;
    }

    public RiSpecCritListResponseDTO getRiSpecificCriteriaQueryResult(RiSpecCritQueryRequestDTO request) {
        RiSpecCritListResponseDTO response = new RiSpecCritListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRiSpecCritList(riCriteriaDAO.getRiSpecificCriteriaList(request.getCritCode(), request.getDateRevisedFrom(), request.getDateRevisedTo(), request.getPartNumber(), request.getPartRevision(), request.getSupplier(), request.getSiteCode(), request.getManufacturer(), request.getPoNumber(), request.getPoLine(), request.getCustomer(), request.getrStatus(),
                request.getRevisedBy(), request.getSkillLevel(), request.getAccountability(), businessUnitList, request.getMachineDataDeviceId()));
        return response;
    }

    //API Call
    public RiSpecCritListResponseDTO getRiSpecificCriteriaQueryResultByRequest(RiSpecCritQueryRequestDTO request) {
        RiSpecCritListResponseDTO response = new RiSpecCritListResponseDTO();
        List<String> businessUnitList;
        businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
//        if(request.isIncludeChildBU()) {
//            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
//        } else {
//            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        }
        response.setRiSpecCritList(riCriteriaDAO.getRiSpecificCriteriaListAndMemoText(request.getCritCode(), request.getDateRevisedFrom(), request.getDateRevisedTo(), request.getPartNumber(), request.getPartRevision(), request.getSupplier(), request.getSiteCode(), request.getManufacturer(), request.getPoNumber(), request.getPoLine(), request.getCustomer(), request.getrStatus(),
                request.getRevisedBy(), request.getSkillLevel(), request.getAccountability(), businessUnitList, request.getMachineDataDeviceId()));
        return response;
    }

    public SaveDeleteRiSpecCritRequestDTO saveUpdateDeleteRiSpecCriteria(SaveDeleteRiSpecCritRequestDTO request, boolean fromGenericIntf) throws Exception, Throwable {
        List<String> businessUnitList =  businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        RiCriteria requestData = request.getCritRecord();
        RiCriteria riCriteria = null;
        RiCriteria riCriteriaHist = null;
        long riCriteriaPk = 0;
        long critSn =0;
//        RiCommCritHist maxRevCritHist = null;
        if(fromGenericIntf) {
            this.initializeOrUpdateRiCrit(request, requestData, riSetup);
        }
        if(request.isIsDeleting()){
            if (requestData.getRiCriteriaPk() > 0) {
                riCriteria = riCriteriaDAO.getRiSpecCriteria(requestData.getCritCode(), requestData.getBusinessUnit(), requestData.getRiCriteriaPk());
            } else {
                riCriteria = riCriteriaDAO.getRiSpecCriteriaByRequest(requestData);
            }
            riCriteria.setRStatus("I");
            riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteria, false, request.getRequiredToolsList());
            return request;
        } else if(request.isIsReactivating()){
            riCriteria = riCriteriaDAO.getRiSpecCriteria(requestData.getCritCode(), requestData.getBusinessUnit(), requestData.getRiCriteriaPk(), "I");
            if(!isNull(riCriteria)){
                riCriteria.setRStatus("A");
            } else {
                request.setMessage("RI_SPEC_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
            riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteria, false, request.getRequiredToolsList());
            return request;
        } else if(request.isIsUpdating()) {
            if (requestData.getRiCriteriaPk() > 0) {
                riCriteria = riCriteriaDAO.getRiSpecCriteria(requestData.getCritCode(), requestData.getBusinessUnit(), requestData.getRiCriteriaPk());
        } else {
                riCriteria = riCriteriaDAO.getRiSpecCriteriaByRequest(requestData);
            }
            if(!isNull(riCriteria)){
                riCriteriaHist = riCriteria.clone();
                riCriteriaHist.setRiCriteriaPk(0);
                riCriteriaHist.setRStatus("I");
                riCriteriaPk = riCriteria.getRiCriteriaPk();
                critSn = riCriteria.getCritSn();
                requestData.setCritRev(riCriteria.getCritRev()+1L);
            } else {
                request.setMessage("RI_SPEC_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            riCriteria = riCriteriaDAO.getRiSpecificCrit(requestData.getCritCode(),requestData.getPartNumber(),
                    requestData.getSupplier(), requestData.getPartRevision(), requestData.getCustomerNumber(),
                    requestData.getSiteCode(), requestData.getManufacturer(), requestData.getPoNumber(),
                    requestData.getPoLine(), requestData.getBusinessUnit(), businessUnitList);
            if(!isNull(riCriteria)){
                if(riCriteria.getRStatus().equals("A")){
                    request.setMessage("RI_SPEC_CRIT_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return request;
                } else {
                    request.setMessage("DEACTIVE_RI_SPEC_CRIT_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    request.setCritRecord(riCriteria);
                    return request;
                }

            }
            riCriteria = new RiCriteria();
        }

        if(riCriteria != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting() && !request.isIsReactivating()){
            // TODO: Validate the data based on requirements
            org.springframework.beans.BeanUtils.copyProperties(requestData, riCriteria);

            if ( request.isIsCreating() ) {
                // perform validations
                String message = validateRiCriteria( riCriteria, true, request.getUserAcceptedWarnings() );
                if ( StringUtils.isNotEmpty( message ) ) {
                    request.setMessage( message );
                    return request;
                }
            }
            this.initializeOrUpdateRiCrit(request, riCriteria, riSetup);
            if(riCriteriaPk != 0){
                riCriteria.setRiCriteriaPk(riCriteriaPk);
            }
            if(critSn != 0){
                riCriteria.setCritSn(critSn);
            }

            if(riCriteriaHist != null) {
                if(riCriteriaHist.getInstMtsn() == null){
                    riCriteriaHist.setInstMtsn(0L);
                } else {
                    Long instMtsnHist = memoService.copyMemoForHistRecord("RI", riCriteria.getBusinessUnit(), riCriteriaHist.getInstMtsn());
                    riCriteriaHist.setInstMtsn(instMtsnHist);
                }
            }

            if(!isNull(riCriteria.getIsInstTextRevised()) && riCriteria.getIsInstTextRevised().equals("T")){
                long instMtsn = memoService.saveMemoHtml("RI", riCriteria.getBusinessUnit(), riCriteria.getInstText(), riCriteria.getInstMtsn());
                riCriteria.setInstMtsn(instMtsn);
            }

            if( request.isIsCreating() ) {
                setRiCriteriaDefaults(riCriteria);
            }

            if("F".equals(riSetup.getReqCritApproval())){
                riCriteria.setDateApproved(now);
                riCriteria.setCritStatus("A");
                riCriteria.setApprovedBy("system");
                riCriteria.setIsApprovedByModified("F");
            } else if(!isNull(riCriteria.getIsApprovedByModified()) && riCriteria.getIsApprovedByModified().equals("T")) {
                riCriteria.setDateApproved(now);
                riCriteria.setCritStatus("A");
                if(fromGenericIntf) {
                    riCriteria.setApprovedBy("system");
                } else {
                    riCriteria.setApprovedBy(userInfo.getLoginId());
                }
                riCriteria.setIsApprovedByModified("F");
            } else {
                riCriteria.setDateApproved(null);
                riCriteria.setCritStatus("W");
                riCriteria.setApprovedBy(null);
            }

            if(request.isIsCreating()){
                riCriteria.setCritRev(1L);
            } else if(request.isIsUpdating() && !isNull(riCriteria.getIsApprovedByModified()) && riCriteria.getIsApprovedByModified().equals("T")){
                riCriteria.setDateApproved(now);
                riCriteria.setCritStatus("A");
                riCriteria.setIsApprovedByModified("F");
            }

            //add spc critieria
            if("A".equals(riCriteria.getCritStatus())) {
                if (!isNull(riCriteria.getSpcCritSn()) && "V".equals(riCriteria.getMeasurementType()) && "T".equals(riCriteria.getMeasurementReq())) {
                    SpcCriteria spcCriteria;
                    boolean isNew = riCriteria.getSpcCritSn() == -1;
                    if (isNew) {
                        spcCriteria = new SpcCriteria();
                    } else {
                        spcCriteria = spcDAO.getCriteria(requestData.getBusinessUnit(), riCriteria.getSpcCritSn());
                        if (isNull(spcCriteria)) {
                            spcCriteria = new SpcCriteria();
                            isNew = true;
                        }
                    }
                    String[] excluded = {"spcCriteriaPk", "critSn", "instMtsn", "attachmentGrp", "critRev"};
                    copyProperties(riCriteria, spcCriteria, excluded);
                    if (riCriteria.getCritRev() != null) {
                        spcCriteria.setCritRev(riCriteria.getCritRev());
                    } else {
                        spcCriteria.setCritRev(1);
                    }
                    riCriteria.setSpcCritSn(spcService.createRiSpcCriteria(spcCriteria, isNew));
                } else if (!isNull(riCriteria.getSpcCritSn()) && riCriteria.getSpcCritSn() == -1) {
                    riCriteria.setSpcCritSn(null);
                }
            }

            riCriteria.setCritDate(now);
            if(fromGenericIntf || request.isFromQIF()) {
                riCriteria.setWhoModified("system");
            } else {
                riCriteria.setWhoModified(userInfo.getLoginId());
            }
            if(request.isIsCreating()){
                riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteria, true, request.getRequiredToolsList());
            }
            else if(request.isIsUpdating()){
                riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteria, false, request.getRequiredToolsList());
                riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteriaHist, true, null);  //Update RStatus and Mtsn in old record
            }
            riCriteria.setIsInstTextRevised("F");

            request.setCritRecord(riCriteria);

            if(request.getCustomElement() != null) {
                CustomElementCreateResponseDTO customElementSaveResponse = customDataCaptureService.createOrUpdateCustomElement(request.getCustomElement());
                EnableCustomDataCaptureRequestDTO customDataCaptureRequestDTO = new EnableCustomDataCaptureRequestDTO();
                customDataCaptureRequestDTO.setEnableDataCapture(false);
                customDataCaptureRequestDTO.setModuleFk(riCriteria.getRiCriteriaPk());
                customDataCaptureRequestDTO.setModuleRev(riCriteria.getCritRev());
                customDataCaptureRequestDTO.setModuleName("RIS");
                customDataCaptureRequestDTO.setLoginId(userInfo.getLoginId());
                List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
                ElementSpecificDataDTO elementSpec = new ElementSpecificDataDTO();
                elementSpec.setElementId(customElementSaveResponse.getElement().getElementId());
                elementSpec.setIsRequired("T");
                elementSpecData.add(elementSpec);
                customDataCaptureRequestDTO.setElementSpecData(elementSpecData);
                customDataCaptureRequestDTO.setScreenName("riSpecificCriteriaDetail");
                customDataCaptureRequestDTO.setBusinessUnit(userInfo.getBusinessUnit());
                customDataCaptureService.updateRecordsToElementsRelation(customDataCaptureRequestDTO);
            }
        }

        return request;
    }

    private String validateRiCriteria( RiCriteria rec, boolean isCreate, List<String> warningsAccepted ) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        String businessUnit = rec.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList( businessUnit );
        if ( warningsAccepted == null ) {
            warningsAccepted = new ArrayList<>();
        }

        if ( isCreate ) {

            // Validate Supplier
            ValidationType validationType = ValidationType.fromString( "N" );
            resultPair = validationService.validateSupplier( rec.getSupplier(), businessUnit, validationType);
            addThisFailure( fails, resultPair, validationType, "supplier", warningsAccepted );

            // Validate Manufacturer
            validationType = ValidationType.fromString( "N" );
            resultPair = validationService.validateManufacturer( rec.getManufacturer(), buList, validationType);
            addThisFailure( fails, resultPair, validationType, "manufacturer", warningsAccepted );

        }

        String tempMessage = "";
        if ( fails.size() > 0 ) {
            tempMessage = new ObjectMapper().writeValueAsString( fails );
        }

        return tempMessage.trim();

    }

    public void setRiCriteriaDefaults( RiCriteria rec ) {
        if(rec.getPeriodicInsp() == null){
            rec.setPeriodicInsp("F");
        }
        if(rec.getAppliesToCertify() == null){
            rec.setAppliesToCertify("F");
        }
        if(rec.getSourceInsp() == null){
            rec.setSourceInsp("F");
        }
        if(rec.getRStatus() == null){
            rec.setRStatus("A");
        }
    }

    private void initializeOrUpdateRiCrit(SaveDeleteRiSpecCritRequestDTO request, RiCriteria riCriteria, RiSetup riSetup) throws SQLException {
        if (request.isIsCreating() && !isNullorEmpty(riSetup.getSubstPartRev())) {
            String dfltKeyValue = riSetup.getSubstPartRev();
            if (isNullorEmpty(riCriteria.getPartRevision())) {
                riCriteria.setPartRevision(dfltKeyValue);
            }
        }
        else if (request.isIsCreating() && isNullorEmpty(riSetup.getSubstPartRev()) && isNullorEmpty(riCriteria.getPartRevision())) {
            riCriteria.setPartRevision(riSetup.getSubstPartRev());
        }
        if(request.isIsCreating() && !"T".equals(riSetup.getReqCritApproval())) {
            riCriteria.setCritStatus("A");
            riCriteria.setApprovedBy(request.getCritRecord().getWhoModified());
            riCriteria.setDateApproved(isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate());
        }
    }

    public RiSpecCritUsageResponseListDTO getRiSpecCriteriaUsageList(CriteriaBaseRequestDTO request){
        RiSpecCritUsageResponseListDTO response = new RiSpecCritUsageResponseListDTO();
        List<RiSpecCritUsageResponse> resultList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<Object[]> objectArrayList =  riCriteriaDAO.getSpecCritUsageList(request.getCritCode(), request.getCritSn(), businessUnitList);
        for(Object[] record: objectArrayList){
            RiSpecCritUsageResponse element = new RiSpecCritUsageResponse();
            element.setRisn(record[0] != null ?((Number)record[0]).longValue() : null);
            element.setReceiverNumber((String)record[1]);
            element.setInspStatus((String)record[2]);
            element.setDateReceived((Date)record[3]);
            element.setDateInspectionStarted((Date)record[4]);
            element.setDateInspectionCompleted((Date)record[5]);
            element.setInspBy((String)record[6]);
            element.setSupplier((String)record[7]);
            element.setSiteCode((String)record[8]);
            element.setPartNumber((String)record[9]);
            element.setOriginatingBusinessUnit((String)record[10]);
            element.setCritCode((String)record[11]);
            element.setCritRev(record[12] != null ?((Number)record[12]).longValue() : null);
            resultList.add(element);
        }
        response.setSpecCritUsageList(resultList);
        return response;
    }

    public RiSpecCritListResponseDTO getRiSpecCritHistoryList(CriteriaBaseRequestDTO request) throws Exception {
        RiSpecCritListResponseDTO response = new RiSpecCritListResponseDTO();
        List<String> businessUnitList =  new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<RiCriteria> historyList = riCriteriaDAO.getRiSpecificCriteriaList(request.getCritCode(), null, null, null, null, null, null, null, null, null, null, null, null, null, null, businessUnitList, null);
        historyList.sort(Comparator.comparingLong(RiCriteria::getCritRev));
        response.setRiSpecCritList(historyList);
//        riCriteriaDAO.getRiSpecificCrit(request.getCritCode(),null, null, null, null, null, null, null, new Long(0), request.getBusinessUnit());

        return response;
    }

    public SaveMultipleRiSpecCritRequestDTO saveMultipleRiSpecCritViaCopyWiz(SaveMultipleRiSpecCritRequestDTO request) throws Exception {
        SaveMultipleRiSpecCritRequestDTO response =  new SaveMultipleRiSpecCritRequestDTO();
        List<RiCriteria> riCritList = new ArrayList<>();
        if(request.getRiCritList() != null && !(request.getRiCritList().isEmpty()) && !isNullorEmpty(request.getBusinessUnit())){
            for(RiCriteria ipCritRecord: request.getRiCritList()){
                ipCritRecord.setRiCriteriaPk(0);
                ipCritRecord.setBusinessUnit(request.getBusinessUnit());
                ipCritRecord.setCritSn(0L);
                ipCritRecord.setCritRev(1L);
                ipCritRecord.setIsInstTextRevised("F");
                riCriteriaDAO.saveUpdateRiSpecCriteria(ipCritRecord, true , null);
                riCritList.add(ipCritRecord);
            }
            response.setRiCritList(riCritList);
        }
        return response;

    }

    private void addThisFailure ( Map<String, String[]> fails, ResultAndMessage resultPair, ValidationType validationType, String name, List<String> warningsAccepted ) {

        boolean fail = !resultPair.isSuccessful;

        if ( validationType == ValidationType.Lookup ) {
            fail = fail && !warningsAccepted.contains( name );
        }

        String[] pair = { validationType.getText(), resultPair.getMessage() };

        if ( fail ) {
            fails.put( name, pair );
        }
    }

    public RiCriteriaUsageListResponseDTO getRiSpecUsage(RiCriteriaUsageListRequestDTO req) {
        RiCriteriaUsageListResponseDTO response = new RiCriteriaUsageListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = riCriteriaDAO.getRiCriteriaUsage(businessUnitList, req.getCritCode(), req.getCritSn());
        return response;
    }

    public RiGetDefaultCritResponseDTO getDefaultCriteria(GetDefaultCritRequestDTO req) {
        RiGetDefaultCritResponseDTO response = new RiGetDefaultCritResponseDTO();
        if("".equals(req.getParentBu())){
            req.setParentBu(req.getBusinessUnit());
        }
        response.setCriteria(riCriteriaDAO.getRiCriteria(req.getCritSn(), req.getParentBu()));
        return response;
    }

    public RiGetDefaultCritResponseDTO updateDefaultCriteria(RiUpdateDefaultCritRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiGetDefaultCritResponseDTO response = new RiGetDefaultCritResponseDTO();
        RiCriteria riCriteria = req.getCritRecord();
        if("".equals(req.getParentBu())){
            req.setParentBu(req.getBusinessUnit());
        }

        //save old record as inactive
        RiCriteria oldCriteria = riCriteriaDAO.getRiCriteria(riCriteria.getCritSn(), req.getParentBu());
        oldCriteria.setRStatus("I");
        if(oldCriteria != null) {
            if(oldCriteria.getInstMtsn() == null){
                oldCriteria.setInstMtsn(0L);
            } else {
                Long instMtsnHist = memoService.copyMemoForHistRecord("RI", riCriteria.getBusinessUnit(), oldCriteria.getInstMtsn());
                oldCriteria.setInstMtsn(instMtsnHist);
            }
        }
        riCriteriaDAO.saveOrUpdate(oldCriteria);

        if(!isNull(riCriteria.getIsInstTextRevised()) && riCriteria.getIsInstTextRevised().equals("T")){
            long instMtsn = memoService.saveMemoHtml("RI", riCriteria.getBusinessUnit(), riCriteria.getInstText(), riCriteria.getInstMtsn());
            riCriteria.setInstMtsn(instMtsn);
        }

        riCriteria.setCritDate(dateUtils.getCurrentUTCDate());
        riCriteria.setWhoModified(userInfo.getLoginId());
        riCriteria.setCritRev(riCriteria.getCritRev() + 1L);
        riCriteria.setRiCriteriaPk(0);

        //riCriteriaDAO.saveUpdateRiSpecCriteria(riCriteria, false);
        riCriteriaDAO.saveOrUpdate(riCriteria);
        riCriteria.setIsInstTextRevised("F");

        return response;
    }

    public RiFaiResultDTO queryRiFai(RiFaiRequestDTO req) throws Exception {
        RiFaiResultDTO response = new RiFaiResultDTO();
        String businessUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( businessUnit ) ) {
            businessUnit = userInfo.getBusinessUnit();
        }
        List<String> buList = businessUnitService.getBusinessUnitList(businessUnit);
        RiSetup riSetup = riSetupDAO.getSiConfig(req.getBusinessUnit());
        List<RiFirstArticle> riFaiList = riFirstArticleDAO.getRiFaiQueryResult(req, riSetup, buList, req.isFilterWithFirstRcptKeyRel());
        response.setRiFaiList(riFaiList);
        return response;
    }

    public RiFaiTransactResponseDTO getRiFaiTransact(RiFaiTransactRequestDTO req) throws Exception {
        RiFaiTransactResponseDTO response = new RiFaiTransactResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<RiFirstArticleTransact> tlist = riFirstArticleDAO.getRiFirstArticleTransacts(session, req.getRiFirstArticleId(), req.getBusinessUnit());
        response.setRiFAITransactList(tlist);
        return response;
    }

    public RiFaiSaveUpdateDTO riFaiSaveUpdate ( RiFaiSaveUpdateDTO req ) throws Exception {
        RiFaiSaveUpdateDTO response = null;

        if ( req.getRiFirstArticlePk() == 0 ) {
            response = createRiFirstArticle( req );
        } else {
            response = updateRiFirstArticle( req );
        }

        return response;
    }

    private RiFaiSaveUpdateDTO createRiFirstArticle( RiFaiSaveUpdateDTO req ) throws Exception {
        List<String> warningsAccepted = new ArrayList<>();
        RiFaiSaveUpdateDTO response = new RiFaiSaveUpdateDTO();
        Session session = sessionFactory.getCurrentSession();
        // set up defaults for not null

        if ( StringUtils.isEmpty( req.getPartType() ) ) {
            req.setPartType( "X" );
        }
        if ( StringUtils.isEmpty( req.getBusinessUnit() ) ) {
            req.setBusinessUnit( userInfo.getBusinessUnit() );
        }
        if (!isNullorEmpty(req.getFaiComplete())
                && "T".equals(req.getFaiComplete())
                && req.getDateCompleted() == null) {
            req.setDateCompleted(utilDAO.getCurrentUTCDate());
            req.setCompletedBy(userInfo.getLoginId());
        }

        RiFirstArticle rec = new RiFirstArticle();
        copyProperties( req, rec );

        // check for duplicate / required
        String errors = validateFirstReceipt( rec, warningsAccepted );
        if ( StringUtils.isNotEmpty( errors ) ) {
            response.setMessage( errors );
            return response;
        }

        long mtsn = memoService.saveMemo( "RI", req.getBusinessUnit(), req.getFaiScope(), null );
        rec.setFaiScopeMtsn(mtsn);

        updateModified( rec );

        riFirstArticleDAO.saveRiFirstArticle ( session, rec );

        RiFirstArticle newrec = riFirstArticleDAO.getRiFirstArticleById(session, rec.getRiFirstArticleId(), rec.getBusinessUnit());
        if ( newrec != null ) {
            copyProperties( newrec, response );
        }

        return response;
    }

    private String validateFirstReceipt ( RiFirstArticle rec, List<String> warningsAccepted ) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        String businessUnit = rec.getBusinessUnit();

        ValidationType validationType = ValidationType.Validation;

        // validate required
        resultPair = validationService.validatePart( rec.getPartNumber(), businessUnit, validationType );
        addThisFailure(fails, resultPair, validationType, "PART_NUMBER", warningsAccepted);

        if ( StringUtils.isEmpty( rec.getFaiType() ) || "X".equals( rec.getFaiType() ) ) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful( false );
            resultPair.setMessage( "FAITYPE_REQUIRED" );
            addThisFailure(fails, resultPair, validationType, "FAI_TYPE", warningsAccepted);
        }
        if ( StringUtils.isEmpty( rec.getPartType() ) || "X".equals( rec.getPartType() ) ) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful( false );
            resultPair.setMessage( "PARTTYPE_REQUIRED" );
            addThisFailure(fails, resultPair, validationType, "PART_TYPE", warningsAccepted);
        }
        if ( StringUtils.isEmpty( rec.getPartRevision() ) ) {
            RiSetup riSetup = riCriteriaDAO.getRiSetup( rec.getBusinessUnit() );
            // PARTREV_REQUIRED
            if ( !"T".equals( riSetup.getIgnorePartRev() ) ) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful( false );
                resultPair.setMessage( "PARTREV_REQUIRED" );
                addThisFailure(fails, resultPair, validationType, "PART_REVISION", warningsAccepted);
            }
        }

        String tempMessage = "";
        if ( fails.size() > 0 ) {
            tempMessage = new ObjectMapper().writeValueAsString( fails );
        }

        return tempMessage.trim();
    }

    private void updateModified( RiFirstArticle rec ) throws Exception {
        String loginId = userInfo.getLoginId();
        Date now = dateUtils.getCurrentUTCDate();
        rec.setDateModified( now );
        rec.setWhoModified( loginId );
    }

    private RiFaiSaveUpdateDTO updateRiFirstArticle( RiFaiSaveUpdateDTO req ) throws Exception {
        List<String> warningsAccepted = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        RiFirstArticle rec = riFirstArticleDAO.getRiFirstArticleById(session, req.getRiFirstArticleId(), req.getBusinessUnit());
        RiFaiSaveUpdateDTO response = new RiFaiSaveUpdateDTO();

        if (!isNullorEmpty(req.getFaiComplete())
                && "T".equals(req.getFaiComplete())
                && req.getDateCompleted() == null) {
            req.setDateCompleted(utilDAO.getCurrentUTCDate());
            req.setCompletedBy(userInfo.getLoginId());
        }

        if(!isNullorEmpty(req.getFaiComplete()) && "F".equals(req.getFaiComplete())) {
            req.setDateCompleted(null);
            req.setCompletedBy(null);
        }

        copyProperties( req, rec );

        // check for duplicate / required
        String errors = validateFirstReceipt( rec, warningsAccepted );
        if ( StringUtils.isNotEmpty( errors ) ) {
            response.setMessage( errors );
            return response;
        }

        if ( "T".equals( req.getIsFaiScopeTextRevised() ) ) {
            Long reqMtsn = req.getFaiScopeMtsn();
            if ( reqMtsn == null ) {
                reqMtsn = Long.valueOf( 0L );
            }
            long mtsn = 0;
            if ( reqMtsn > 0 ) {
                MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(req.getBusinessUnit(), "RI", "A", reqMtsn, false );
                if ( ! memoTextIntfc.getMemoText().equals( req.getFaiScope() ) ) {
                    mtsn = memoService.saveMemo( "RI", req.getBusinessUnit(), req.getFaiScope(), reqMtsn );
                } else {
                    mtsn = reqMtsn;
                }
            } else {
                mtsn = memoService.saveMemo( "RI", req.getBusinessUnit(), req.getFaiScope(), reqMtsn );
            }
            rec.setFaiScopeMtsn( mtsn );
        }

        updateModified( rec );

        riFirstArticleDAO.saveRiFirstArticle ( session, rec );

        copyProperties( rec, response );

//        response.setWorkOrder( req.getWorkOrder() );
//        response.setFactoryCode( req.getFactoryCode() );

        return response;
    }

    public RiFaiSaveUpdateDTO deleteRiFAI( RiFaiSaveUpdateDTO req ) {
        RiFaiSaveUpdateDTO response = null;

        long riFirstArticlePk = req.getRiFirstArticlePk();

        if ( riFirstArticlePk == 0 ) {
            response = new RiFaiSaveUpdateDTO();
            response.setMessage( "No primary key included. Unable to delete.");
        } else {

            boolean success = riFirstArticleDAO.deleteRiFAI( riFirstArticlePk );

            if ( success ) {
                response = req;
            } else {
                response = new RiFaiSaveUpdateDTO();
            }
        }

        return response;
    }

    public GetRiClauseToCommonCritListResponseDTO getRiClauseToCommonCritRelList(GetRiClauseToCommonCritListRequestDTO request){
        GetRiClauseToCommonCritListResponseDTO response = new GetRiClauseToCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<RiClauseToCommonCrit> clauseToCommonCritList = new ArrayList<>();
        List<RiClauseToCrit> critList = criteriaDAO.getRiClauseToCritList(request.getClauseCode(), businessUnitList);
        for(RiClauseToCrit temp : critList){
            List<String> recordBuList = businessUnitService.getBusinessUnitList(temp.getBusinessUnit());
            RiClauseToCommonCrit mergedRecord = new RiClauseToCommonCrit();
            copyProperties(temp, mergedRecord);
            RiCommCrit comCrit = criteriaDAO.getRiCriteria(recordBuList, temp.getCritCode());
            if(comCrit != null) {
                mergedRecord.setAppliesToCertify(comCrit.getAppliesToCertify());
                mergedRecord.setCritDesc(comCrit.getCritDesc());
                mergedRecord.setOrigBusinessUnit(comCrit.getBusinessUnit());
                RiClauseToCritExt clauseToCritExt = criteriaDAO.getRiClauseToCritExt(recordBuList, temp.getRiClauseToCritPk());
                if(clauseToCritExt != null) {
                    mergedRecord.setRevisedBy(clauseToCritExt.getRevisedBy());
                    mergedRecord.setDateRevised(clauseToCritExt.getDateRevised());
                }
                clauseToCommonCritList.add(mergedRecord);
            }
        }

        response.setClauseToCommonCritList(clauseToCommonCritList);
        return response;
    }

    public GetRiClauseToCommonCritListResponseDTO riClauseToCommonCritSaveOrUpdate(RiClauseToCritSaveOrUpdateRequestDTO request) throws SQLException{
        GetRiClauseToCommonCritListResponseDTO response = new GetRiClauseToCommonCritListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        for (int i = 0; i < request.getClauseToCommonCritList().size(); i++) {

            RiCommCrit comCrit = criteriaDAO.getRiCriteria(businessUnitList, request.getClauseToCommonCritList().get(i).getCritCode());
            if (!isNull(comCrit)) {
                RiClauseToCrit critRelRecord = new RiClauseToCrit();
                copyProperties(request.getClauseToCommonCritList().get(i), critRelRecord);
                List<RiClauseToCrit> existingCriteria = criteriaDAO.getRiClauseToCritList(critRelRecord.getClauseCode(), critRelRecord.getCritCode(), critRelRecord.getWarehouse(), businessUnitList);

                if(!request.getClauseToCommonCritList().get(i).isIsDeleting()
                        && ((request.getClauseToCommonCritList().get(i).isIsCreating() && existingCriteria.size() > 0 )
                        || (existingCriteria.size() > 0 && !isNullorEmpty(existingCriteria.get(0).getWarehouse()))
                        || existingCriteria.size() > 1 )){
                    response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
                    return response;
                }
                if (request.getClauseToCommonCritList().get(i).isIsDeleting()) {
                    criteriaDAO.deleteObject(critRelRecord);
                    RiClauseToCritExt clauseToCritExt = criteriaDAO.getRiClauseToCritExt(businessUnitList, critRelRecord.getRiClauseToCritPk());
                    if(clauseToCritExt != null) {
                        criteriaDAO.deleteObject(clauseToCritExt);
                    }
                } else {
                    criteriaDAO.saveOrUpdate(critRelRecord);
                    RiClauseToCritExt clauseToCritExt = new RiClauseToCritExt();
                    copyProperties(critRelRecord, clauseToCritExt);
                    Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
                    clauseToCritExt.setDateRevised(now);
                    clauseToCritExt.setRevisedBy(userInfo.getLoginId());
                    criteriaDAO.saveOrUpdate(clauseToCritExt);
                }
            } else {
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
            }
        }
        if(StringUtils.isEmpty(response.getMessage())){
            GetRiClauseToCommonCritListRequestDTO requestResponse = new GetRiClauseToCommonCritListRequestDTO();
            requestResponse.setBusinessUnit(request.getBusinessUnit());
            requestResponse.setClauseCode(request.getClauseCode());
            response = getRiClauseToCommonCritRelList(requestResponse);
        }
       return response;
    }

    public GetRiCommodityToCommonCritListResponseDTO getRiCommodityToCommonCritRelList(GetRiCommodityToCommonCritListRequestDTO request){
        GetRiCommodityToCommonCritListResponseDTO response = new GetRiCommodityToCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<RiCommodityToCommonDTO> commodityToCommonCritList = new ArrayList<>();
        List<RiCommToCrit> critList = criteriaDAO.getRiCommodityToCritList(request.getCommRefNum(), businessUnitList);
        for(RiCommToCrit temp : critList){
            List<String> recordBuList = businessUnitService.getBusinessUnitList(temp.getBusinessUnit());
            RiCommodityToCommonDTO mergedRecord = new RiCommodityToCommonDTO();
            copyProperties(temp, mergedRecord);
            RiCommCrit comCrit = criteriaDAO.getRiCriteria(recordBuList, temp.getCritCode());
            if(!isNull(comCrit)) {
                mergedRecord.setCritDesc(comCrit.getCritDesc());
                mergedRecord.setAppliesToCertify(comCrit.getAppliesToCertify());
                mergedRecord.setOrigBusinessUnit(comCrit.getBusinessUnit());
            }
            RiCommToCritExt ext = criteriaDAO.getRiCommToCritExt(recordBuList, temp.getRiCommToCritPk());
            if(ext != null) {
                mergedRecord.setRevisedBy(ext.getRevisedBy());
                mergedRecord.setDateRevised(ext.getDateRevised());
            }
            commodityToCommonCritList.add(mergedRecord);
        }

        response.setRiCommodityToCommList(commodityToCommonCritList);
        return response;
    }

    public GetRiCommodityToCommonCritListResponseDTO riCommodityToCommonCritSaveOrUpdate(RiCommodityToCritSaveOrUpdateRequestDTO request) throws SQLException{
        GetRiCommodityToCommonCritListResponseDTO response = new GetRiCommodityToCommonCritListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        for (int i = 0; i < request.getRiCommodityToCommList().size(); i++) {
            RiCommCrit comCrit = criteriaDAO.getRiCriteria(businessUnitList, request.getRiCommodityToCommList().get(i).getCritCode());
            if (!isNull(comCrit)) {
                RiCommToCrit critRelRecord = new RiCommToCrit();
                copyProperties(request.getRiCommodityToCommList().get(i), critRelRecord);
                List<RiCommToCrit> existingCriteria = criteriaDAO.getRiCommodityToCritList(critRelRecord.getCommRefNum(), critRelRecord.getCritCode(), critRelRecord.getWarehouse(), businessUnitList);
                if(!request.getRiCommodityToCommList().get(i).isIsDeleting()
                        && ((request.getRiCommodityToCommList().get(i).isIsCreating() && existingCriteria.size() > 0 )
                        || (existingCriteria.size() > 0 && !isNullorEmpty(existingCriteria.get(0).getWarehouse()))
                        || existingCriteria.size() > 1 )){
                    response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
                    return response;
                }
                if (request.getRiCommodityToCommList().get(i).isIsDeleting()) {
                    criteriaDAO.deleteObject(critRelRecord);
                    RiCommToCritExt ext = criteriaDAO.getRiCommToCritExt(businessUnitList, critRelRecord.getRiCommToCritPk());
                    if(ext != null) {
                        criteriaDAO.deleteObject(ext);
                    }
                } else {
                    criteriaDAO.saveOrUpdate(critRelRecord);
                    RiCommToCritExt ext = new RiCommToCritExt();
                    copyProperties(critRelRecord, ext);
                    Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
                    ext.setDateRevised(now);
                    ext.setRevisedBy(userInfo.getLoginId());
                    criteriaDAO.saveOrUpdate(ext);
                }
            } else {
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
            }
        }
        if(StringUtils.isEmpty(response.getMessage())){
            GetRiCommodityToCommonCritListRequestDTO requestResponse = new GetRiCommodityToCommonCritListRequestDTO();
            requestResponse.setBusinessUnit(request.getBusinessUnit());
            requestResponse.setCommRefNum(request.getCommRefNum());
            response = getRiCommodityToCommonCritRelList(requestResponse);
        }
       return response;
    }

    public GetRiPartGrpToCommonCritListResponseDTO getRiPartGrpToCommonCritRelList(GetRiPartGrpToCommonCritListRequestDTO request){
        GetRiPartGrpToCommonCritListResponseDTO response = new GetRiPartGrpToCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<RiPgrpToComCritDTO> pgrpToCommonCritList = new ArrayList<>();
        List<RiPgrpToCrit> critList = criteriaDAO.getRiPartGroupToCritList(request.getPartGroup(), businessUnitList);
        for(RiPgrpToCrit temp : critList){
            List<String> recordBuList = businessUnitService.getBusinessUnitList(temp.getBusinessUnit());
            RiPgrpToComCritDTO mergedRecord = new RiPgrpToComCritDTO();
            copyProperties(temp, mergedRecord);
            RiCommCrit comCrit = criteriaDAO.getRiCriteria(recordBuList, temp.getCritCode());
            if(comCrit != null) {
                mergedRecord.setCritDesc(comCrit.getCritDesc());
                mergedRecord.setAppliesToCertify(comCrit.getAppliesToCertify());
                mergedRecord.setOrigBusinessUnit(comCrit.getBusinessUnit());
                RiPgrpToCritExt ext = criteriaDAO.getRiPgrpToCritExt(recordBuList, temp.getRiPgrpToCritPk());
                if(ext != null) {
                    mergedRecord.setRevisedBy(ext.getRevisedBy());
                mergedRecord.setDateRevised(ext.getDateRevised());
                }
                pgrpToCommonCritList.add(mergedRecord);
            }
        }

        response.setPartGrpToCommCritList(pgrpToCommonCritList);
        return response;
    }

    public GetRiPartGrpToCommonCritListResponseDTO riPartGrpToCommonCritSaveOrUpdate(RiPartGrpToCritSaveOrUpdateRequestDTO request) throws SQLException{
        GetRiPartGrpToCommonCritListResponseDTO response = new GetRiPartGrpToCommonCritListResponseDTO();
        List<String> businessUnitList = businessUnitService.getAmListOfCBUAndMBU();
        for (int i = 0; i < request.getPartGrpToCommCritList().size(); i++) {
            RiCommCrit comCrit = criteriaDAO.getRiCriteria(businessUnitList, request.getPartGrpToCommCritList().get(i).getCritCode());
            if (!isNull(comCrit)) {
                RiPgrpToCrit critRelRecord = new RiPgrpToCrit();
                copyProperties(request.getPartGrpToCommCritList().get(i), critRelRecord);
                List<RiPgrpToCrit> existingCriteria = criteriaDAO.getRiPartGroupToCritList(critRelRecord.getPartGroup(), critRelRecord.getCritCode(), critRelRecord.getWarehouse(), businessUnitList);
                if(!request.getPartGrpToCommCritList().get(i).isIsDeleting()
                        && ((request.getPartGrpToCommCritList().get(i).isIsCreating() && existingCriteria.size() > 0 )
                        || (existingCriteria.size() > 0 && !isNullorEmpty(existingCriteria.get(0).getWarehouse()))
                        || existingCriteria.size() > 1 )){
                    response.setMessage(PropertyUtil.getString("DUPLICATE_CRITERIA_EXISTS"));
                    return response;
                }
                if (request.getPartGrpToCommCritList().get(i).isIsDeleting()) {
                    criteriaDAO.deleteObject(critRelRecord);
                    RiPgrpToCritExt ext = criteriaDAO.getRiPgrpToCritExt(businessUnitList, critRelRecord.getRiPgrpToCritPk());
                    if(ext != null) {
                        criteriaDAO.deleteObject(ext);
                    }
                } else {
                    criteriaDAO.saveOrUpdate(critRelRecord);
                    RiPgrpToCritExt ext = new RiPgrpToCritExt();
                    copyProperties(critRelRecord, ext);
                    Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
                    ext.setDateRevised(now);
                    ext.setRevisedBy(userInfo.getLoginId());
                    criteriaDAO.saveOrUpdate(ext);
                }
            } else {
                response.setMessage("ENTER_VALID_COMMON_CRITERIA");
            }
        }
        if(StringUtils.isEmpty(response.getMessage())){
            GetRiPartGrpToCommonCritListRequestDTO requestResponse = new GetRiPartGrpToCommonCritListRequestDTO();
            requestResponse.setBusinessUnit(request.getBusinessUnit());
            requestResponse.setPartGroup(request.getPartGroup());
            response = getRiPartGrpToCommonCritRelList(requestResponse);
        }
       return response;
    }

    public RiMasterQueryResultDTO getRiMasterQueryResult(RiMasterQueryRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiMasterQueryResultDTO response = new RiMasterQueryResultDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<RiMasterQueryResultRecordDTO> resultList = riMasterDAO.getRiMasterQueryResultList(businessUnitList, req.getBusinessUnit(), req.getPartNumber(), req.getPartRev(), req.getSupplier(), req.getSiteCode(), req.getManufacturer(), req.getPartFamily(), req.getPartCriticalityCode(), req.getDateOfFirstReceipt(), req.getCurrentLevel(), req.getPreviousLevel(),
                    req.getChangeDirection(), req.getRevisedBy(), req.getChangeSource(), req.getReasonChangedSampling(), req.getCurrentLevelRevision(), req.getDateRevised(), req.getLotsSkipped(), req.getQualificationLots(), req.getSkipLots(), req.getReasonChangedSkipLot(), req.getQualifyingLotsReq(), req.getOverrideNumberOfDays(), req.getDateLastInspected(), req.getDateLastSkipped(), req.getDisContSampl(), req.getRecordUsedInSampling(), req.getRecordUsedInFirstRcptChk(), req.getRecordUsedInSkipLotChk(), req.getrStatus());
        response.setRiMasterRelationList(resultList);
        return response;
    }

    public RiSampleLevelListResponseDTO getRiSampleLevelList(RiSampleLevelListRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiSampleLevelListResponseDTO response = new RiSampleLevelListResponseDTO();
        List<RiSampLevel> resultList =  riMasterDAO.getRiSampleLevelListForRiMaster(req.getRiMasterPk(), req.getBusinessUnit());
        response.setRiSmapleLevelList(resultList);
        return response;
    }

    public RiFirstReceiptHistoryListResponseDTO getRiFirstReceiptHistoryList(RiFirstRcptSkipLotSampleListRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiFirstReceiptHistoryListResponseDTO response = new RiFirstReceiptHistoryListResponseDTO();
        List<RiFirstRcptHist> resultList =  riMasterDAO.getRiFirstRcptHistList(req.getPartNumber(), req.getPartRevision(), req.getSupplier(), req.getSiteCode(), req.getManufacturer(), req.getBusinessUnit());
        response.setRiFirstRcptHistList(resultList);
        return response;
    }

    public RiSkipLotHistoryListResponseDTO getRiSkipLotHistoryList(RiFirstRcptSkipLotSampleListRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiSkipLotHistoryListResponseDTO response = new RiSkipLotHistoryListResponseDTO();
        List<RiSkipLotHist> resultList =  riMasterDAO.getRiSkipLotHistList(req.getPartNumber(), req.getPartRevision(), req.getSupplier(), req.getSiteCode(), req.getManufacturer(), req.getBusinessUnit());
        response.setRiSkipLotHistList(resultList);
        return response;
    }

    public RiSampleLevelListResponseDTO getRiSampleLevelHistList(RiFirstRcptSkipLotSampleListRequestDTO req) throws InvalidParameterException, IOException, SQLException, Exception{
        RiSampleLevelListResponseDTO response = new RiSampleLevelListResponseDTO();
        List<RiSampLevelHist> resultList =  riMasterDAO.getRiSampLevelHistList(req.getRiMasterPk(), req.getBusinessUnit());
        response.setRiSampleLevelHistList(resultList);
        return response;
    }

    public RiMasterSaveUpdateDeleteRequestDTO saveUpdateDeleteRiMaster(RiMasterSaveUpdateDeleteRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
        RiMaster requestData = request.getRiMaster();
        RiMaster riMaster = null;
        long riMasterPk = 0;
        if(request.isIsDeleting()){
          riMaster = riMasterDAO.getRiMasterRecord(requestData.getPartNumber(), requestData.getSupplier(), requestData.getPartRevision(), requestData.getSiteCode(), requestData.getManufacturer(), requestData.getPartFamily(), requestData.getBusinessUnit());
            riMaster.setRStatus("I");
            riMasterDAO.saveUpdateDeleteRiMaster(riMaster, null, null,false);
        }
        else if(request.isIsUpdating() || request.isIsReactivating()){
            riMaster = riMasterDAO.getRiMasterRecord(requestData.getPartNumber(), requestData.getSupplier(), requestData.getPartRevision(), requestData.getSiteCode(), requestData.getManufacturer(), requestData.getPartFamily(), requestData.getBusinessUnit());
            if(!isNull(riMaster)){
                riMasterPk = riMaster.getRiMasterPk();
                if(request.isIsReactivating()){
                    requestData.setRStatus("A");
                }
//                this.initializeOrUpdateRiMaster(request.isIsCreating(), riMaster, riSetup);
            }
            else{
                request.setMessage("RI_MASTER_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            RiMaster riMasterTemp =  new RiMaster();
            org.springframework.beans.BeanUtils.copyProperties(requestData, riMasterTemp);
            this.initializeOrUpdateRiMaster(request.isIsCreating(), riMasterTemp, riSetup);
            riMaster = riMasterDAO.getRiMasterRecord(riMasterTemp.getPartNumber(), riMasterTemp.getSupplier(), riMasterTemp.getPartRevision(), riMasterTemp.getSiteCode(), riMasterTemp.getManufacturer(), riMasterTemp.getPartFamily(), riMasterTemp.getBusinessUnit());
            if(!isNull(riMaster)){
                if(riMaster.getRStatus().equals("A")){
                    request.setMessage("ACTIVE_RI_MASTER_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return request;
                }
                else{
                    request.setMessage("DEACTIVE_RI_MASTER_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    request.setRiMaster(riMaster);
                    return request;
                }
            }
            riMaster = new RiMaster();
        }

        if(riMaster != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            // TODO: Validate the data based on requirements
            String[] excluded = {"riMasterPk", "lastSkipDate", "lastInspection", "firstDate", "changeDate","skipDateMod","frstRcptDateMod"};
            org.springframework.beans.BeanUtils.copyProperties(requestData, riMaster, excluded);
            riMaster.setLastSkipDate(requestData.getLastSkipDate());
            riMaster.setLastInspection(requestData.getLastInspection());
            riMaster.setFirstDate(requestData.getFirstDate());
            riMaster.setChangeDate(requestData.getChangeDate());
            riMaster.setSkipDateMod(requestData.getSkipDateMod());
            riMaster.setFrstRcptDateMod(requestData.getFrstRcptDateMod());

            if ( request.isIsCreating() ) {
                if( !request.isManufacturerDisabled() && !riMaster.getManufacturer().equals(riSetup.getDfltKeyRelVal())){
                    if(isNullorEmpty(riMaster.getManufacturer())){
                        request.setMessage("INVALID_MANUFACTURER");
                        return request;
                    }
                    else{
                        GManufacturer gManufacturer =  gManufacturerDAO.getManufacturer(riMaster.getManufacturer(), businessUnitList);
                        if(isNull(gManufacturer)){
                            request.setMessage("INVALID_MANUFACTURER");
                            return request;
                        }
                    }
                }
                if( !request.isPartFamilyDisabled() && !riMaster.getPartFamily().equals(riSetup.getDfltKeyRelVal())){
                    List<String> pfList =  itemDAO.getPartFamilies(businessUnitList);
                    if(isNullorEmpty(riMaster.getPartFamily()) || isNull(pfList) || pfList.size() == 0 || !pfList.contains(riMaster.getPartFamily())){
                        request.setMessage("INVALID_PART_FAMILY");
                        return request;
                    }
                }
                this.initializeOrUpdateRiMaster(request.isIsCreating(), riMaster, riSetup);
            }

            if(riMasterPk != 0){
                riMaster.setRiMasterPk(riMasterPk);
            }
            RiFirstRcptHist maxRevFirstRecpt = null;
            RiSkipLotHist maxRevSkipLot = null;
    //            riMaster.setCritDate(dateUtils.getCurrentUTCDate());
    //            riCriteria.setWhoModified(userInfo.getLoginId());
            if(request.isIsReactivating()){
                riMasterDAO.saveUpdateDeleteRiMaster(riMaster, null, null, false);
            }
            else if(request.isIsCreating()){
                if(!isNull(requestData.getIsFirstReceiptModified()) && requestData.getIsFirstReceiptModified()){
                    maxRevFirstRecpt = riMasterDAO.getMaxRevRiFirstRcptHist(riMaster.getPartNumber(), riMaster.getPartRevision(), riMaster.getSupplier(), riMaster.getManufacturer(), riMaster.getBusinessUnit(), riMaster.getSiteCode());
                    if(isNull(maxRevFirstRecpt)){
                        maxRevFirstRecpt = new RiFirstRcptHist();
                        maxRevFirstRecpt.setRiFirstRcptHistPk(0);
                    }
                    this.updateFirstRcptData(maxRevFirstRecpt, riMaster);
                }
                if(!isNull(requestData.getIsSkipLotModified()) && riMaster.getIsSkipLotModified()){
                    maxRevSkipLot = riMasterDAO.getMaxRevRiSkipLotHist(riMaster.getPartNumber(), riMaster.getPartRevision(), riMaster.getSupplier(), riMaster.getManufacturer(), riMaster.getBusinessUnit(), riMaster.getSiteCode());
                    if(isNull(maxRevSkipLot)){
                        maxRevSkipLot = new RiSkipLotHist();
                        maxRevSkipLot.setRiSkipLotHistPk(0);
                    }
                    this.updateSkipLotData(maxRevSkipLot, riMaster);
                }
                riMasterDAO.saveUpdateDeleteRiMaster(riMaster, maxRevFirstRecpt, maxRevSkipLot, true);

            }
            else if(request.isIsUpdating()){
                if(!isNull(requestData.getIsFirstReceiptModified()) && requestData.getIsFirstReceiptModified()){
                    maxRevFirstRecpt = riMasterDAO.getMaxRevRiFirstRcptHist(riMaster.getPartNumber(), riMaster.getPartRevision(), riMaster.getSupplier(), riMaster.getManufacturer(), riMaster.getBusinessUnit(), riMaster.getSiteCode());
                    if(isNull(maxRevFirstRecpt)){
                        maxRevFirstRecpt = new RiFirstRcptHist();
                        maxRevFirstRecpt.setRiFirstRcptHistPk(0);
                    }
                    this.updateFirstRcptData(maxRevFirstRecpt, riMaster);
                }
                if(!isNull(requestData.getIsSkipLotModified()) && riMaster.getIsSkipLotModified()){
                    maxRevSkipLot = riMasterDAO.getMaxRevRiSkipLotHist(riMaster.getPartNumber(), riMaster.getPartRevision(), riMaster.getSupplier(), riMaster.getManufacturer(), riMaster.getBusinessUnit(), riMaster.getSiteCode());
                    if(isNull(maxRevSkipLot)){
                        maxRevSkipLot = new RiSkipLotHist();
                        maxRevSkipLot.setRiSkipLotHistPk(0);
                    }
                    this.updateSkipLotData(maxRevSkipLot, riMaster);
                }
                riMasterDAO.saveUpdateDeleteRiMaster(riMaster, maxRevFirstRecpt, maxRevSkipLot, false);
            }
            riMaster.setIsFirstReceiptModified(false);
            riMaster.setIsSkipLotModified(false);
            request.setRiMaster(riMaster);
        }
        return request;
    }

    private void updateSkipLotData(RiSkipLotHist maxRevSkipLot, RiMaster recordToBeSaved) throws SQLException{
        maxRevSkipLot.setDateModified(dateUtils.getCurrentUTCDate());
        recordToBeSaved.setSkipDateMod(dateUtils.getCurrentUTCDate());
        if(maxRevSkipLot.getRiSkipLotHistPk() > 0){
            maxRevSkipLot.setRevision(maxRevSkipLot.getRevision() + 1);
            maxRevSkipLot.setRiSkipLotHistPk(0);
        }
        else{
            maxRevSkipLot.setRevision(1);
        }
        maxRevSkipLot.setUseAsSkipLot(recordToBeSaved.getUseAsSkipLot());
        maxRevSkipLot.setLotsSkipped(recordToBeSaved.getLotsSkipped());
        maxRevSkipLot.setSkipFrequency(recordToBeSaved.getSkipFrequency());
        maxRevSkipLot.setQualLotsReq(recordToBeSaved.getQualLotsReq());
        maxRevSkipLot.setQualLotsCompl(recordToBeSaved.getQualLotsCompl());
        maxRevSkipLot.setLastSkipDate(recordToBeSaved.getLastSkipDate());
        maxRevSkipLot.setLastSkipSn(recordToBeSaved.getLastSkipSn());
        maxRevSkipLot.setLastInspection(recordToBeSaved.getLastInspection());
        maxRevSkipLot.setAllowSkipLotTmpl(recordToBeSaved.getAllowSkipLotTmpl());
        maxRevSkipLot.setSkipChngReason(recordToBeSaved.getSkipChngReason());
        maxRevSkipLot.setSiteCode(recordToBeSaved.getSiteCode());
        maxRevSkipLot.setPartNumber(recordToBeSaved.getPartNumber());
        maxRevSkipLot.setPartRevision(recordToBeSaved.getPartRevision());
        maxRevSkipLot.setSupplier(recordToBeSaved.getSupplier());
        maxRevSkipLot.setManufacturer(recordToBeSaved.getManufacturer());
        maxRevSkipLot.setBusinessUnit(recordToBeSaved.getBusinessUnit());
        maxRevSkipLot.setWhoModified(userInfo.getLoginId());
        recordToBeSaved.setSkipRev(maxRevSkipLot.getRevision());
        recordToBeSaved.setSkipWhoMod(userInfo.getLoginId());
    }

    private void updateFirstRcptData(RiFirstRcptHist maxRevRcptData, RiMaster recordToBeSaved) throws SQLException{
        maxRevRcptData.setDateModified(dateUtils.getCurrentUTCDate());
        recordToBeSaved.setFrstRcptDateMod(dateUtils.getCurrentUTCDate());
        if(maxRevRcptData.getRiFirstRcptHistPk() > 0){
            maxRevRcptData.setRevision(maxRevRcptData.getRevision() + 1);
            maxRevRcptData.setRiFirstRcptHistPk(0);
        }
        else{
            maxRevRcptData.setRevision(1);
        }
        maxRevRcptData.setPartNumber(recordToBeSaved.getPartNumber());
        maxRevRcptData.setPartRevision(recordToBeSaved.getPartRevision());
        maxRevRcptData.setSupplier(recordToBeSaved.getSupplier());
        maxRevRcptData.setManufacturer(recordToBeSaved.getManufacturer());
        maxRevRcptData.setBusinessUnit(recordToBeSaved.getBusinessUnit());
        maxRevRcptData.setWhoModified(userInfo.getLoginId());
        maxRevRcptData.setSiteCode(recordToBeSaved.getSiteCode());
        maxRevRcptData.setUseAsFirstRcpt(recordToBeSaved.getUseAsFirstRcpt());
        maxRevRcptData.setFirstDate(recordToBeSaved.getFirstDate());
        maxRevRcptData.setForceFOnNextR(recordToBeSaved.getForceFOnNextR());
        maxRevRcptData.setSiteCode(recordToBeSaved.getSiteCode());
        recordToBeSaved.setFrstRcptRev(maxRevRcptData.getRevision());
        recordToBeSaved.setFrstRcptWhoMod(userInfo.getLoginId());
    }

    private void initializeOrUpdateRiMaster(boolean isCreating, RiMaster riMaster, RiSetup riSetup) {
        if (isCreating) {
            String dfltKeyValue = isNullorEmpty(riSetup.getDfltKeyRelVal()) ? "N/A": riSetup.getDfltKeyRelVal();
            if (isNullorEmpty(riMaster.getPartNumber())) {
                riMaster.setPartNumber(dfltKeyValue);
            }
            if (isNullorEmpty(riMaster.getSupplier())) {
                riMaster.setSupplier(dfltKeyValue);
            }
            if (isNullorEmpty(riMaster.getSiteCode())) {
                riMaster.setSiteCode(dfltKeyValue);
            }
            if (isNullorEmpty(riMaster.getManufacturer())) {
                riMaster.setManufacturer(dfltKeyValue);
            }
            if (isNullorEmpty(riMaster.getPartFamily())) {
                riMaster.setPartFamily(dfltKeyValue);
            }
            if (isNullorEmpty(riMaster.getPartRevision())) {
                riMaster.setPartRevision(dfltKeyValue);
            }
        }
    }

    public RiMasterMassUpdateRequestDTO massUpdateRiMaster(RiMasterMassUpdateRequestDTO request) throws Exception {
        RiMasterMassUpdateRequestDTO response =  new RiMasterMassUpdateRequestDTO();
        List<RiMaster> responseList = new ArrayList();
        List<RiMaster> requestDataList = request.getRiMasterRecordList();
        RiMaster massUpdateData = request.getMassUpdateParams();
        for(RiMaster riMasterRecord: requestDataList){
			boolean isSkipLotParamsModified = false;
            if(!isNullorEmpty(massUpdateData.getUseAsSkipLot())){
                riMasterRecord.setUseAsSkipLot(massUpdateData.getUseAsSkipLot());
				isSkipLotParamsModified = true;
            }
            if(!isNullorEmpty(massUpdateData.getAllowSkipLotTmpl())){
                riMasterRecord.setAllowSkipLotTmpl(massUpdateData.getAllowSkipLotTmpl());
				isSkipLotParamsModified = true;
            }
            if(!isNull(massUpdateData.getSkipFrequency())){
                riMasterRecord.setSkipFrequency(massUpdateData.getSkipFrequency());
				isSkipLotParamsModified = true;
            }
            if(!isNull(massUpdateData.getQualLotsReq())){
                riMasterRecord.setQualLotsReq(massUpdateData.getQualLotsReq());
				isSkipLotParamsModified = true;
            }
            if(!isNull(massUpdateData.getOverrideDays())){
                riMasterRecord.setOverrideDays(massUpdateData.getOverrideDays());
				isSkipLotParamsModified = true;
            }
            if(!isNull(massUpdateData.getLotsSkipped())){
                riMasterRecord.setLotsSkipped(massUpdateData.getLotsSkipped());
				isSkipLotParamsModified = true;
            }
            if(!isNull(massUpdateData.getQualLotsCompl())){
                riMasterRecord.setQualLotsCompl(massUpdateData.getQualLotsCompl());
				isSkipLotParamsModified = true;
            }
            if(!isNullorEmpty(massUpdateData.getSkipChngReason())){
                riMasterRecord.setSkipChngReason(massUpdateData.getSkipChngReason());
				isSkipLotParamsModified = true;
            }
            if(isSkipLotParamsModified){
                RiSkipLotHist maxRevSkipLot = null;
                maxRevSkipLot = riMasterDAO.getMaxRevRiSkipLotHist(riMasterRecord.getPartNumber(), riMasterRecord.getPartRevision(), riMasterRecord.getSupplier(), riMasterRecord.getManufacturer(), riMasterRecord.getBusinessUnit(), riMasterRecord.getSiteCode());
                if(isNull(maxRevSkipLot)){
                    maxRevSkipLot = new RiSkipLotHist();
                    maxRevSkipLot.setRiSkipLotHistPk(0);
                }
                RiSkipLotHist tempRecord = new RiSkipLotHist();
                org.springframework.beans.BeanUtils.copyProperties(maxRevSkipLot, tempRecord);
                this.updateSkipLotData(tempRecord, riMasterRecord);
                tempRecord.setRiSkipLotHistPk(0);
                riMasterDAO.saveUpdateDeleteRiMaster(riMasterRecord, null, tempRecord, false);
            }

            riMasterRecord.setIsFirstReceiptModified(false);
            riMasterRecord.setIsSkipLotModified(false);
            responseList.add(riMasterRecord);
        }
        response.setRiMasterRecordList(responseList);
        return response;

    }

    public RiSampleLevelSaveUpdateRequestDTO saveUpdateRiSampleLevel(RiSampleLevelSaveUpdateRequestDTO request) throws Exception {
        RiSampleLevelSaveUpdateRequestDTO response = new RiSampleLevelSaveUpdateRequestDTO();
        long riMasterPk = 0;
        if(request.isIsCreatingRiMaster()){
            RiMaster riMaster =  request.getRiMaster();
            RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
            this.initializeOrUpdateRiMaster(request.isIsCreatingRiMaster(), riMaster, riSetup);
            RiMaster riMasterFromDb = riMasterDAO.getRiMasterRecord(riMaster.getPartNumber(), riMaster.getSupplier(), riMaster.getPartRevision(), riMaster.getSiteCode(), riMaster.getManufacturer(), riMaster.getPartFamily(), riMaster.getBusinessUnit());
            if(!isNull(riMasterFromDb)){
                if(riMasterFromDb.getRStatus().equals("A")){
                    response.setMessage("ACTIVE_RI_MASTER_EXIST");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
                else{
                    response.setMessage("DEACTIVE_RI_MASTER_EXIST");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    response.setRiMaster(riMasterFromDb);
                    return response;
                }
            }
            riMasterDAO.saveUpdateDeleteRiMaster(riMaster, null, null, true);
            RiMaster riMasterNewFromDb = riMasterDAO.getRiMasterRecord(riMaster.getPartNumber(), riMaster.getSupplier(), riMaster.getPartRevision(), riMaster.getSiteCode(), riMaster.getManufacturer(), riMaster.getPartFamily(), riMaster.getBusinessUnit());
            riMasterPk = riMasterNewFromDb.getRiMasterPk();
            response.setRiMaster(riMasterNewFromDb);
        }
        else{
            riMasterPk = request.getRiMaster().getRiMasterPk();
        }
        List<RiSampLevel> riSampleLevelList = request.getRiSampleLevelList();
        if( !isNull(riSampleLevelList) && riSampleLevelList.size() > 0){
            riMasterDAO.saveUpdateRiSmapleLevel(riSampleLevelList, riMasterPk);
        }
        return response;
    }

    public ReportResponseDTO generateRiReport(ReceivingInspectionRecordRequestDTO request) throws JRException, IOException, Exception, IllegalAccessException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        if ("listOfAllRi".equals(request.getReportOption())) {
            response = fillJasperReportForAllRi(session, request);
        } else {
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"riReport" + File.separator + "RIReport_1.jasper";
            String reportTempFolder = webAppContextPath + "WEB-INF"+File.separator+"reports"+File.separator+"NonConformanceProcReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF"+File.separator+"reports");
            String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
            String zipFileName = "ReceivingInspecitonProcessReports";
            String folderName = zipFileName+ "_" +strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if(file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Long> risnList = request.getRisnList();
                for(Long risn : risnList) {
                    List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
                    ReceivingInspectionRecordRequestDTO req = new ReceivingInspectionRecordRequestDTO();
                    copyProperties(request, req);
                    req.setRisn(risn);
                    ReportResponseDTO responsePdf =  this.fillRiReport( compiledReportFilePath, req, attachmentList);

                    if(risnList.size() == 1 && (!request.isPrintRelatedAttachments() || (request.isPrintRelatedAttachments() && attachmentList.isEmpty() ))){
                        response = responsePdf;
                        return response;
                    }

                    String insideFolderName = responsePdf.getFilename().replace(".pdf","");
                    File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                    if(insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                +File.separator + responsePdf.getFilename());
                        if(responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (request.isPrintRelatedAttachments()) {
                            for (AttachmentRequestDTO attachmentGroup : attachmentList) {
                                if(attachmentGroup.getAttachmentGrp() == 0) {
                                    continue;
                                }
                                List <AttachmentResponseDTO> attachmentResponseList = getAttachmentListForReport(attachmentGroup.getAttachmentGrp(), request.getBusinessUnit(), "RI");
                                for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                    if("T".equals(attachmentResponse.getStoreFile()) && "Success: ".equals(attachmentResponse.getMessage())) {
                                        OutputStream attachmentOutputStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                                +File.separator + attachmentResponse.getFilename());
                                        if(attachmentResponse.getAttachment() != null) {
                                            attachmentOutputStream.write(attachmentResponse.getAttachment());
                                        }
                                        attachmentOutputStream.close();
                                    }
                                }
                            }
                        }

                    } else {
                        throw new IOException("No write permission");
                    }
                }
                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath+".zip"));
                reportService.convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
                reportZip.close();
                File zipFile = new File(actualfolderPath+".zip");
                byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
                response.setAttachment(zipByteArr);
                response.setFilename(zipFileName+".zip");
                if (file.exists()) {
                    FileUtils.forceDelete(file);
                }
                if (zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                }
            } else {
                throw new IOException("No write permission");
            }
        }
        return response;
    }

    public ReportResponseDTO fillRiReport(String compiledReportFilePath, ReceivingInspectionRecordRequestDTO request, List <AttachmentRequestDTO> attachmentList) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException, Exception, Throwable  {

        List<ReceivingInspectionRecordReportDTO> scheduleData = new ArrayList<>();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        //ReceivingInspectionRecordReportDTO scheduleData = new ReceivingInspectionRecordReportDTO();
        scheduleData = fillRi(request);
        BigDecimal risn=null;
        String receiverNu=null;
        Map parameters = new HashMap();
        if(!scheduleData.isEmpty())
        {
         timeZoneConvertService.convertTimeZoneForRiRecordDTO(scheduleData);
         risn = scheduleData.get(0).getRisn();
         receiverNu = scheduleData.get(0).getReceiverNum();
        parameters.put("receiverNum", scheduleData.get(0).getReceiverNum());
        parameters.put("businessUnit", scheduleData.get(0).getBusinessUnit());
        parameters.put("qtyOpen", scheduleData.get(0).getQtyOpen());
        parameters.put("qtyAccepted", scheduleData.get(0).getQtyAccepted());
        parameters.put("qtyRejected", scheduleData.get(0).getQtyRejected());
        parameters.put("qtyScrap", scheduleData.get(0).getQtyScrap());
        parameters.put("qtyMrb", scheduleData.get(0).getQtyMrb());
        parameters.put("inspBy", scheduleData.get(0).getInspBy());
        parameters.put("qtyDestroyed", scheduleData.get(0).getQtyDestroyed());
        parameters.put("qtyStocked", scheduleData.get(0).getQtyStocked());
        parameters.put("additionalChanges", scheduleData.get(0).getAdditionalChanges());
        parameters.put("countryOfMelt", scheduleData.get(0).getCountryOfMelt());
        parameters.put("country", scheduleData.get(0).getCountry());
        parameters.put("dateCompleted", dateUtils.convertToBuTimeZone(scheduleData.get(0).getDateCompleted(), buTimeZoneId));
        parameters.put("dateInsp", dateUtils.convertToBuTimeZone(scheduleData.get(0).getDateInsp(), buTimeZoneId));
        parameters.put("received", scheduleData.get(0).getLotQty());
        parameters.put("ardNumber", scheduleData.get(0).getArdNumber());
        parameters.put("finalQry", scheduleData.get(0).getFinalQry());
        parameters.put("inspByFullName", accessControlDAO.getLoginIdFullName(scheduleData.get(0).getInspBy()));
        parameters.put("purchasingUom", scheduleData.get(0).getPurchasingUom());
        scheduleData.get(0).setWhoModified(scheduleData.get(0).getWhoModified() + "   " + accessControlDAO.getLoginIdFullName(scheduleData.get(0).getWhoModified()));
        scheduleData.get(0).setWhoModified(scheduleData.get(0).getStartedBy()+ "   " + accessControlDAO.getLoginIdFullName(scheduleData.get(0).getStartedBy()));
        }
        JRBeanCollectionDataSource scheduleDataSource = new JRBeanCollectionDataSource(scheduleData);

        ReceivingInspectionRecordReportDTO riRecord = new ReceivingInspectionRecordReportDTO();
        if(!scheduleData.isEmpty()) {
            riRecord = scheduleData.get(0);
        }

        List<ReceivingInspectionPurchasingDetailReportDTO> pusData = new ArrayList<>();
        List<ReceivingInspectionPurchasingDetailReportDTO> pusData1 = new ArrayList<>();
        List<RiReportFullPODetailsDTO> poDetailList = new ArrayList<>();
        RiReportFullPODetailsDTO poDetails = new RiReportFullPODetailsDTO();
        poDetails.setHeaderNotes(getMemoHtmlForRI(riRecord.getPurchHeaderNoteMtsn(), riRecord.getBusinessUnit()));
        poDetails.setLineNotes(getMemoHtmlForRI(riRecord.getPurchNotesMtsn(), riRecord.getBusinessUnit()));
        if (!isNull(riRecord.getPurchAttachmentGrp()) && !riRecord.getPurchAttachmentGrp().equals(BigDecimal.ZERO)) {
            poDetails.setAttList(fillAttachments(request, riRecord.getPurchAttachmentGrp()));
            if(request.isIncludePurchasingDetail() && riRecord.getPurchAttachmentGrp() != null) {
                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                atReq.setAttachmentGrp(riRecord.getPurchAttachmentGrp().longValue());
                atReq.setModuleType("RI");
                attachmentList.add(atReq);
            }
        }
        pusData= fillPuReport(request,risn,receiverNu);
        for (ReceivingInspectionPurchasingDetailReportDTO obj : pusData) {

            obj.setClauseNotes(getMemoHtmlForRI( obj.getClauseMtsn(), riRecord.getBusinessUnit()));

            BigDecimal attachmentGr = pusData.get(0).getAttachmentGrp();

            obj.setAttlist(fillAttachments(request, attachmentGr));
            pusData1.add(obj);
            if(request.isIncludePurchasingDetail() && attachmentGr != null) {
                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                atReq.setAttachmentGrp(attachmentGr.longValue());
                atReq.setModuleType("RI");
                attachmentList.add(atReq);
            }
        }

        poDetails.setClauseList(pusData1);
        poDetailList.add(poDetails);
        JRBeanCollectionDataSource pusDataDataSource = new JRBeanCollectionDataSource(poDetailList);

       // Get Criteria list
        boolean retrieveRICriteria = true; // TODO: set value from request
        List<RICriteriaRecordDTO> measureList = null;
        List<RiReportCriteriaDTO> criteriaList = null;
        if(retrieveRICriteria) {
            RICriteriaRequestDTO critReq = new RICriteriaRequestDTO();

            critReq.setRisn(risn.longValue());
            critReq.setBusinessUnit(riRecord.getBusinessUnit());
            critReq.setInitialize(false);
            critReq.setPreview(false);

            RICriteriaListResponseDTO critResponse = receivingInspectionService.getRiCriteriaList(critReq, false);
            if(critResponse != null) {
                measureList = critResponse.getRiCriteriaRecords();
            }

            if(measureList != null) {
                criteriaList = new ArrayList<>();
                Map<Long, RiReportCriteriaDTO> riResultPkMap = new HashMap<>();
                Map<String, GOperationStatus> operationStatusMap = new HashMap<>();
                RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
                for(RICriteriaRecordDTO measure: measureList) {

                    if(!isNullorEmpty(measure.getOperationStatus())) {
                        GOperationStatus operationStatus = null;
                        if(!operationStatusMap.containsKey(measure.getOperationStatus())) {
                            operationStatus = operationStatusDAO.getCriteriaStatus(measure.getOperationStatus(), buList);
                            operationStatusMap.put(measure.getOperationStatus(), operationStatus);
                        } else {
                            operationStatus = operationStatusMap.get(measure.getOperationStatus());
                        }
                        if(!isNull(operationStatus) && "T".equals(operationStatus.getExcludeCriteriaReportsRi())) {
                            // then exclude this criteria from printing
                            continue;
                        }
                    }
                    measure.setRevisionDate(dateUtils.convertToBuTimeZone(measure.getRevisionDate(), buTimeZoneId));

                    Long riResultPk = (Long) measure.getRiResultPk();
                    if(riResultPkMap.containsKey(riResultPk)) {
                        riResultPkMap.get(riResultPk).addMeasure(measure);
                    } else {
                        RiReportCriteriaDTO criteria = new RiReportCriteriaDTO();
                        copyProperties(measure, criteria);
                        criteria.addMeasure(measure);
                        if(criteria.getResultMtsn() == null) {
                            criteria.setResultMtsn(0L);
                        }
                        String resultComment = getMemoHtmlForRI(criteria.getResultMtsn(), measure.getBusinessUnit());
                        String instructionComment = getMemoHtmlForRiInstruction(criteria.getInstMtsn(), measure.getOriginatingBusinessUnit(), criteria.getCritCode(), criteria.getCritRev(), measure.getCritSn(), measure.getCritType(), riSetup.getReqCritApproval());
                        criteria.setResultCommentsDTO(utilService.getMemoTextForReportDTO(resultComment));
                        criteria.setInstructionCommentsDTO(utilService.getMemoTextForReportDTO(instructionComment));
                        if (criteria.getResultAttachmentGrp() != 0) {
                            criteria.setResultAttList(fillAttachments(request, BigDecimal.valueOf(criteria.getResultAttachmentGrp()), "RI"));
                            if(request.isIncludeInspectionCriteria()) {
                                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                                atReq.setAttachmentGrp(criteria.getResultAttachmentGrp());
                                atReq.setModuleType("RI");
                                attachmentList.add(atReq);
                            }
                        }
                        if (criteria.getAttachmentGrpViewable()!= 0) {
                            criteria.setViewabletAttList(fillAttachments(request, BigDecimal.valueOf(criteria.getAttachmentGrpViewable())));
                            if(request.isIncludeInspectionCriteria()) {
                                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                                atReq.setAttachmentGrp(criteria.getAttachmentGrpViewable());
                                atReq.setModuleType("RI");
                                attachmentList.add(atReq);
                            }
                        }
                        if (criteria.getInstAttachmentGrp() != 0) {
                            criteria.setInstructionAttList(fillAttachments(request,
                                    BigDecimal.valueOf(criteria.getInstAttachmentGrp()), "RI"));
                            if(request.isIncludeInspectionCriteria()) {
                                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                                atReq.setAttachmentGrp(criteria.getInstAttachmentGrp());
                                atReq.setModuleType("RI");
                                attachmentList.add(atReq);
                            }
                        }
                        criteriaList.add(criteria);
                        riResultPkMap.put(riResultPk, criteria);
                    }
                }
            }
        }

        // Set Tool Number List
        List<RiReportToolNumberDTO> toolNumberList = null;
        if (request.isIncludeToolNumbersList() && (request.getRisnList()).isEmpty() == false) {
            toolNumberList = receivingDAO.getToolNumberList((request.getRisnList()).get(0), buList);
        }
        List<List<RiReportToolNumberDTO> > toolData = new ArrayList<>();
        toolData.add(toolNumberList);
        JRBeanCollectionDataSource toolNumberListDataSource = new JRBeanCollectionDataSource(toolData);
        JRBeanCollectionDataSource criteriaDataSource = new JRBeanCollectionDataSource(criteriaList);
        JRBeanCollectionDataSource measurementDataSource = new JRBeanCollectionDataSource(measureList);

        boolean isTraceable = StringHelper.simpleStringToBoolean(riRecord.getIsLotControlled())
                || StringHelper.simpleStringToBoolean(riRecord.getIsSerialized());
        // Inspector Remarks: For traceable reports
        RiReportMemoTextAttListDTO inspectorRemarks = new RiReportMemoTextAttListDTO();
        inspectorRemarks.setMemoText(getMemoHtmlForRI(riRecord.getLotResultMtsn(), riRecord.getBusinessUnit()));
        if (riRecord.getAttachmentGrp() != null && !riRecord.getAttachmentGrp().equals(BigDecimal.ZERO)) {
            inspectorRemarks.setAttList(fillAttachments(request, riRecord.getAttachmentGrp(), "RI"));
            if(riRecord.getAttachmentGrp() != null) {
                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                atReq.setAttachmentGrp(riRecord.getAttachmentGrp().longValue());
                atReq.setModuleType("RI");
                attachmentList.add(atReq);
            }
        }

        List<RiReportMemoTextAttListDTO> inspectorRemarksList = new ArrayList<>();
        inspectorRemarksList.add(inspectorRemarks);
        JRBeanCollectionDataSource inspectorRemarksDataSource = new JRBeanCollectionDataSource(inspectorRemarksList);

        // Traceable Result: For traceable reports
        List<ReceivingInspectionTraceableElementsReportDTO> tranData = new ArrayList<>();
        tranData= fillTransReport(request, risn, receiverNu);
        if(tranData.size()==0)
        {
            tranData.add(new ReceivingInspectionTraceableElementsReportDTO());
        }
        JRBeanCollectionDataSource tranDataDataSource = new JRBeanCollectionDataSource(tranData);

        List<ReceivingInspectionReceivingLotResultReportDTO> receivingLotResultData = new ArrayList<>();
        ReceivingInspectionReceivingLotResultReportDTO rSetObj = new ReceivingInspectionReceivingLotResultReportDTO();
        rSetObj.setNcList(fillNonconformanceInformations(request, risn));
        receivingLotResultData.add(rSetObj);
        JRBeanCollectionDataSource receivingLotResultDataSource = new JRBeanCollectionDataSource(receivingLotResultData);

        List<SrReceiver> srReceiverData = new ArrayList<>();
        srReceiverData= fillSrReceiver(request, receiverNu);
        srReceiverData = timeZoneConvertService.convertTimeZoneForSrReceiver(srReceiverData);
        JRBeanCollectionDataSource srReceivertDataSource = new JRBeanCollectionDataSource(srReceiverData);

        byte companyLogoByteArray[] = userInfo.getReportHeaderImage();
        if(companyLogoByteArray != null){
            InputStream companyLogoStream = new ByteArrayInputStream(companyLogoByteArray);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }

        parameters.put("reportHeader", "Receiving Inspection");
        parameters.put("pusData", pusDataDataSource);
        parameters.put("tranData", tranDataDataSource);
        parameters.put("receivingLotResultData", receivingLotResultDataSource);
        parameters.put("srReceivertData", srReceivertDataSource);
        parameters.put("criteriaData", criteriaDataSource);
        parameters.put("measureData", measurementDataSource);
        parameters.put("inspectorRemarksData", inspectorRemarksDataSource);
        parameters.put("toolNumberListDataSource", toolNumberListDataSource);

        parameters.put("isTraceable", (Boolean) isTraceable);
        parameters.put("showCriteria", (Boolean) request.isIncludeInspectionCriteria());
        parameters.put("showMeasurement", (Boolean) request.isIncludeDetailedMeasurement() && request.getMeasurements().equals("printWithCriteria"));
        parameters.put("showMeasurementList", (Boolean) request.isIncludeDetailedMeasurement() && request.getMeasurements().equals("printAsCompletelist"));
        parameters.put("showPurchDetails", (Boolean) request.isIncludePurchasingDetail());
        parameters.put("showSqlQuery", (Boolean) request.isShowSqlQueryOnReport());
        parameters.put("showGraphicHeader", (Boolean) request.isIncludeImageOnHeader());
        parameters.put("printBarcode", (Boolean) request.isPrintBarcodeForEachSN());
       // parameters.put("attachmentsDataData", attachmentsDataSource);
        parameters.put("includeToolNumbersList", (Boolean) request.isIncludeToolNumbersList());
        parameters.put("toolNumberList", new JRBeanCollectionDataSource(toolNumberList));



        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, scheduleDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        String fileName = receiverNu + "_" + risn;
        fileName = reportService.removeSpecialCharacters(fileName);
        reportService.exportToPdf(jasperPrint, response, fileName + ".pdf");

        return response;

    }

    private String getMemoHtmlForRI(BigDecimal mtsn, String businessUnit) {
        if(mtsn == null) {
            return null;
        }
        return getMemoHtmlForRI(mtsn.longValue(), businessUnit);
    }
    private String getMemoHtmlForRI(long mtsn, String businessUnit) {
        if(mtsn == 0) {
            return null;
        }
        String htmlText = memoService.getMemoText(new MemoRequestDTO("RI", "A", mtsn), businessUnit, false).getMemoHtml();
        if(htmlText != null) {
            htmlText = StringHelper.filterMemoTextForPdf(htmlText);
        }
        return htmlText;
    }

    private String getMemoHtmlForRiInstruction(long mtsn, String businessUnit, String critCode, long critRev, Long critSn, String critType, String reqCriteriaApproval) {
        if(mtsn == 0) {
            return null;
        }
        InspectionMemoRequestDTO req = new InspectionMemoRequestDTO();
        MemoRequestDTO memoReq = new MemoRequestDTO("RI","A", mtsn, businessUnit);
        req.setBusinessUnit(businessUnit);
        req.setCritCode(critCode);
        req.setCritRev(critRev);
        req.setCritSN(critSn);
        req.setCritType(critType);
        req.setReqCritApproval(reqCriteriaApproval);
        req.setMemoRequestDTO(memoReq);
        String htmlText = receivingInspectionService.getMemoText(req).getMemoHtml();
        if(htmlText != null) {
            htmlText = StringHelper.filterMemoTextForPdf(htmlText);
        }
        return htmlText;
    }


     public List<AttachmentResponseDTO> getAttachmentListForReport(Long grp, String businessUnit) throws SQLException {
         return getAttachmentListForReport(grp, businessUnit, "RI");
     }
     public List<AttachmentResponseDTO> getAttachmentListForReport(Long grp, String businessUnit, String moduleType) throws SQLException {
        List <AttachmentResponseDTO> responseList = new ArrayList<>();
        AttachmentRequestDTO aRequest = new AttachmentRequestDTO();
        aRequest.setAttachmentGrp(grp);
        aRequest.setBusinessUnit(businessUnit);
        aRequest.setrStatus("A");
        aRequest.setModuleType(moduleType);
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(aRequest);

            if (responses != null && responses.size() > 0) {
                for (AttachmentResponseDTO response : responses) {
                    if (response.getDmsn() != 0 && !isNullorEmpty(response.getDmsnBusinessUnit())) {
                        try {
                            DMDocumentQueryRequestDTO dmDocumentQueryRequestDTO = new DMDocumentQueryRequestDTO();
                            dmDocumentQueryRequestDTO.setDmsn(String.valueOf(response.getDmsn()));
                            dmDocumentQueryRequestDTO.setBusinessUnit(response.getDmsnBusinessUnit());
                            dmDocumentQueryRequestDTO.setIsForAttachmentBar("T");
                            dmDocumentQueryRequestDTO.setAuthenticated(true);
                            List<DmDocumentResultDTO> dmDocumentResultList = dmDocumentService.getDmDocumentList(dmDocumentQueryRequestDTO);
                            if (dmDocumentResultList.size() > 0) {
                                AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
                                copyProperties(response, tempRequest);
                                tempRequest.setModuleType(aRequest.getModuleType());
                                tempRequest.setrStatus(aRequest.getrStatus());
                                responseList.add(attachmentsService.getAttachment(tempRequest));
                            }
                        } catch (Exception e) {
                            e.printStackTrace();
                        }
                    } else {
                        AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
                        copyProperties(response, tempRequest);
                        tempRequest.setModuleType(aRequest.getModuleType());
                        tempRequest.setrStatus(aRequest.getrStatus());
                        responseList.add(attachmentsService.getAttachment(tempRequest));
                    }
                }

            }
        }
        return responseList;
    }

    private List<ReceivingInspectionRecordReportDTO> fillRi(ReceivingInspectionRecordRequestDTO req)throws Exception {
        List<ReceivingInspectionRecordReportDTO> response =  new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = riRecordDAO.queryRiList(req, businessUnits, userInfo.getRestrictCustomer());
        return response;
    }

    private List<ReceivingInspectionPurchasingDetailReportDTO> fillPuReport(ReceivingInspectionRecordRequestDTO req,BigDecimal risn,String receiverNu)throws Exception {
        List<ReceivingInspectionPurchasingDetailReportDTO> response =  new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = riRecordDAO.queryPurList(req, businessUnits,risn,receiverNu);
        return response;
    }
    private List<ReceivingInspectionTraceableElementsReportDTO> fillTransReport(ReceivingInspectionRecordRequestDTO req,BigDecimal risn,String receiverNu)throws Exception {
        List<ReceivingInspectionTraceableElementsReportDTO> response =  new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = riRecordDAO.queryTramnsList(req, businessUnits,risn,receiverNu);
        return response;
    }

    private List<SrReceiver> fillSrReceiver(ReceivingInspectionRecordRequestDTO req, String receiverNu)throws Exception {
        List<SrReceiver> response =  new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = srReceiverDAO.getSrReceiverList(receiverNu, businessUnits);
        return response;
    }

    private List<ReceivingInspectionAttachmentReportDTO> fillAttachments(ReceivingInspectionRecordRequestDTO req, BigDecimal attachmentGr)throws Exception {
        return fillAttachments(req, attachmentGr, "RI");
    }
    private List<ReceivingInspectionAttachmentReportDTO> fillAttachments(ReceivingInspectionRecordRequestDTO req, BigDecimal attachmentGr, String moduleType)throws Exception {
        List<ReceivingInspectionAttachmentReportDTO> response =  new ArrayList<>();
        List<String> fileNameList = reportService.getAttachmentFileNameList(attachmentGr.longValue(), req.getBusinessUnit(), "A", moduleType);
        if(fileNameList != null) {
            for(String fileName: fileNameList) {
                ReceivingInspectionAttachmentReportDTO record = new ReceivingInspectionAttachmentReportDTO();
                record.setBusinessUnit(req.getBusinessUnit());
                record.setFilename(fileName);
                response.add(record);
            }
        }
//        response = riRecordDAO.getRiAttachmentsList(req, attachmentGr);
        return response;
    }

    private List<ReceivingInspectionNonconformanceInformationReportDTO> fillNonconformanceInformations(ReceivingInspectionRecordRequestDTO req,BigDecimal risn)throws Exception {
        List<ReceivingInspectionNonconformanceInformationReportDTO> response =  new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        response = riRecordDAO.getRiNonconformanceInformationList(req, risn);
        return response;
    }

    public UploadRiCriteriaResponseDTO uploadRiCriteria(QIFUploadDTO request) throws Exception, Throwable {
        UploadRiCriteriaResponseDTO response = new UploadRiCriteriaResponseDTO();
        List<SaveDeleteRiSpecCritRequestDTO> savedCriteriaList = new ArrayList();
        SaveDeleteRiSpecCritRequestDTO saveCriteriaResult = new SaveDeleteRiSpecCritRequestDTO();

        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setNamespaceAware(true);
        DocumentBuilder db = dbf.newDocumentBuilder();
        Document doc = db.parse(new InputSource(new StringReader(request.getXmlString())));

        String webAppContextPath = context.getRealPath("");
        String schemaPath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                "QIF" + File.separator + "QIFApplications" + File.separator + "QIFDocument.xsd";
        QIFValidator qifValidator = new QIFValidator();
        Boolean isValidQIFFile = qifValidator.validateQIFFile(doc, schemaPath);

        if (!isValidQIFFile) {
            response.setMessage("INVALID_QIF_CRITERIA_FILE");
            return response;
        }

        doc.getDocumentElement().normalize();

        Date now = dateUtils.getCurrentUTCDate();

        String unitOfMeasure = null;

        RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );

        GItemMaster qifPartInfo = qifService.getQIFPartInfo(doc);

        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        GItemMaster gItemMaster = itemDAO.getItemMaster( qifPartInfo.getPartNumber(), businessUnits );

        if ( gItemMaster != null && !isNullorEmpty(gItemMaster.getUnitOfMeasure()) ) {
            unitOfMeasure = gItemMaster.getUnitOfMeasure();
        }

        QIFTraceabilityDataDTO traceabilityData = qifService.getQIFTraceabilityInfo(doc);

        List<QIFCriteriaDataDTO> criteriaDataList = qifService.getQIFCriteriaData(doc);

        for ( int i = 0; i < criteriaDataList.size(); i++ ) {
            QIFCriteriaDataDTO criteriaData = criteriaDataList.get( i );

            String partNumber = null;
            String partRevision = null;
            String customerNumber = null;
            String supplierNumber = null;
            String poNumber = null;
            if ( !isNullorEmpty(qifPartInfo.getPartNumber())) {
                partNumber = qifPartInfo.getPartNumber();
            }
            if ( !isNullorEmpty(qifPartInfo.getPartRevision()) && "F".equals(riSetup.getIgnorePartRev())) {
                partRevision = qifPartInfo.getPartRevision();
            } else {
                if ( !isNullorEmpty(riSetup.getSubstPartRev())) {
                    partRevision = riSetup.getSubstPartRev();
                } else {
                    partRevision = "N/A";
                }
            }
            if ( !isNullorEmpty(traceabilityData.getCustomerNumber())) {
                customerNumber = traceabilityData.getCustomerNumber();
            }
            if ( !isNullorEmpty(traceabilityData.getSupplierNumber())) {
                supplierNumber = traceabilityData.getSupplierNumber();
            }
            if ( !isNullorEmpty(traceabilityData.getPoNumber())) {
                poNumber = traceabilityData.getPoNumber();
            }

            RiCriteria findRiCriteria = riCriteriaDAO.getRiSpecificCrit(criteriaData.getCritCode(), partNumber, supplierNumber, partRevision, customerNumber,
                    null, null, poNumber, null, request.getBusinessUnit(), null);
            if(!isNull(findRiCriteria)){
                continue;
            }

            SaveDeleteRiSpecCritRequestDTO saveRiCriteriaRequest = new SaveDeleteRiSpecCritRequestDTO();
            RiCriteria riCriteria = new RiCriteria();

            riCriteria.setLotByLot("T");
            riCriteria.setFirstarticle("F");
            riCriteria.setEngineering("F");
            riCriteria.setPeriodicInsp("T");

            if ( !isNullorEmpty(riSetup.getSampMthdDflt()) ) {
                riCriteria.setPlanCode(riSetup.getSampMthdDflt());
            }

            if ( riSetup.getAqlDflt() != null) {
                riCriteria.setAql(riSetup.getAqlDflt());
            } else {
                riCriteria.setPercentQty(100L);
            }

            if ( !isNullorEmpty(riSetup.getInspLevelDflt()) ) {
                riCriteria.setInspectionLevel(riSetup.getInspLevelDflt());
            }

            if ( !isNullorEmpty(qifPartInfo.getPartNumber())) {
                riCriteria.setPartNumber(qifPartInfo.getPartNumber());
            }
            if ( !isNullorEmpty(qifPartInfo.getPartRevision())  && "F".equals(riSetup.getIgnorePartRev())) {
                riCriteria.setPartRevision(qifPartInfo.getPartRevision());
            }

            riCriteria.setBusinessUnit(request.getBusinessUnit());

            riCriteria.setPeriodType("N");
            riCriteria.setPreloadQtyType("1");
            riCriteria.setAttachmentGrpViewable(0L);
            riCriteria.setToolNumbersRequired("F");
            riCriteria.setAllowAttributeSpecs("F");
            riCriteria.setHostMrpType("IMPORT");
            riCriteria.setHostLastImportDate(now);
            riCriteria.setWhoModified("system");
            riCriteria.setAccountability("C");
            riCriteria.setCritRev(1L);
            riCriteria.setCritDate(now);
            riCriteria.setRStatus("A");
            riCriteria.setSourceInsp("F");
            riCriteria.setAppliesToCertify("F");
            riCriteria.setInstMtsn(0L);

            if ( !isNullorEmpty(unitOfMeasure)) {
                riCriteria.setUnits2(unitOfMeasure);
            }

            if ( !isNullorEmpty(traceabilityData.getCustomerNumber())) {
                riCriteria.setCustomerNumber(traceabilityData.getCustomerNumber());
            }

            if ( !isNullorEmpty(traceabilityData.getSupplierNumber())) {
                riCriteria.setSupplier(traceabilityData.getSupplierNumber());
            }

            if ( !isNullorEmpty(traceabilityData.getPoNumber())) {
                riCriteria.setPoNumber(traceabilityData.getPoNumber());
            }

            riCriteria.setCritCode(criteriaData.getCritCode());
            riCriteria.setMeasurementReq(criteriaData.getMeasurementReq());
            riCriteria.setMeasurementType(criteriaData.getMeasurementType());
            riCriteria.setToleranceType(criteriaData.getToleranceType());
            riCriteria.setIsInstTextRevised(criteriaData.getIsInstTextRevised());

            if ("T".equals(riCriteria.getIsInstTextRevised())) {
                riCriteria.setInstText(criteriaData.getInstText());
            }

            if ( !isNullorEmpty(criteriaData.getCritDesc()) ) {
                riCriteria.setCritDesc(criteriaData.getCritDesc());
            }

            if ( !isNull(criteriaData.getSpecMin()) ) {
                riCriteria.setSpecMin(criteriaData.getSpecMin());
            }

            if ( !isNull(criteriaData.getSpecMax()) ) {
                riCriteria.setSpecMax(criteriaData.getSpecMax());
            }

            if ( !isNullorEmpty(criteriaData.getTarget()) ) {
                riCriteria.setTarget(new BigDecimal(criteriaData.getTarget()));
            }

            if ( !isNullorEmpty(criteriaData.getNegativeTolerance()) ) {
                riCriteria.setNegativeTolerance(new BigDecimal(criteriaData.getNegativeTolerance()));
            }

            if ( !isNullorEmpty(criteriaData.getPositiveTolerance()) ) {
                riCriteria.setPositiveTolerance(new BigDecimal(criteriaData.getPositiveTolerance()));
            }

            saveRiCriteriaRequest.setCritRecord(riCriteria);
            saveRiCriteriaRequest.setBusinessUnit(request.getBusinessUnit());
            saveRiCriteriaRequest.setIsCreating(true);
            saveRiCriteriaRequest.setIsUpdating(false);
            saveRiCriteriaRequest.setFromQIF(true);

            saveCriteriaResult = saveUpdateDeleteRiSpecCriteria(saveRiCriteriaRequest, false);
            savedCriteriaList.add(saveCriteriaResult);
        }

        response.setRiCriteriaList(savedCriteriaList);
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllRi(Session session, ReceivingInspectionRecordRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(session, request.getBusinessUnit());
        /* Fetching All Ri Records */
        List<RiRecord> riRecords = getRiRecords(request.getRisnList(), businessUnitList);
        riRecords = timeZoneConvertService.convertTimeZoneForRiRecords(riRecords);

        /* Convert List to JRBeanCollectionDataSource */
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(riRecords);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", itemsJRBean);

        if (request.isShowSqlQueryOnReport()) {
            parameters.put("sqlQuery", getSqlQueryForAllRiProcessReportFromUI(request.getRisnList(), businessUnitList));
        }
        else {
            parameters.put("sqlQuery", null);
        }

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "riProcessReport" + File.separator + "riProcessReportForAllRi.jasper";
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
         reportService.exportToPdf(jasperPrint, response, "RI Process Report For All RI.pdf");

        return response;
    }

    private String getSqlQueryForAllRiProcessReportFromUI(List<Long> risn, List<String> businessUnitList) {
        List<String> updatedRisn = risn.stream().map(intNumber -> Long.toString(intNumber)).collect(Collectors.toList());

        String sqlQuery = "Query\n\nSELECT * FROM RI_RECORD\n" +
                "WHERE (\n" +
                "(RISN in :risnList\n" +
                "AND BUSINESS_UNIT in :businessUnitList\n" +
                "))\n" +
                "order by RISN";
        if(!updatedRisn.isEmpty()){
            sqlQuery = sqlQuery.replaceAll(":risnList", "('" + String.join("' ,'", updatedRisn) + "')");
        }

        if(!businessUnitList.isEmpty()){
            sqlQuery = sqlQuery.replaceAll(":businessUnitList", "('" + String.join("' ,'", businessUnitList) + "')");
        }

        return sqlQuery;
    }

    /**
     * Here the RiRecord will be retrieved for list of risn and businessUnitList.
     * First it divides the list into multiple chunks. Then it retrieves data for each chunk
     * and combine them for return data together.
     * For avoiding the parameter limitation in hibernate, the threshold is set for each chunk 2000.
     */
    private List<RiRecord> getRiRecords(List<Long> risn, List<String> businessUnitList){
        List<RiRecord> riRecords = new ArrayList<>();
        int numberOfPartition = (int)Math.ceil(risn.size() / 2000.00);
        List<List<Long>> partitionList = ListPartition.ofSize(risn, numberOfPartition);

        for(List<Long> list: partitionList){
            riRecords.addAll(riRecordDAO.getSiRecordByRisn(list, businessUnitList));
        }

        return riRecords;
    }

    public RiSampleLevelSaveUpdateRequestDTO buildRiMasterSampleLevelDTO(RiRecord riRecord, RiSetup riSetup, String businessUnit, boolean isCreating, List<RiSampLevel> sampleRelations){
        RiSampleLevelSaveUpdateRequestDTO response = new RiSampleLevelSaveUpdateRequestDTO();

        response.setBusinessUnit(businessUnit);
        response.setIsCreatingRiMaster(isCreating);
        response.setRiMaster(getRiMasterDefultBasedOnRiSetup(riSetup, riRecord.getPartNumber(), riRecord.getSupplier(),
                riRecord.getSiteCode(), riRecord.getManufacturer(), riRecord.getPartFamily(), businessUnit,
                riRecord.getPartRevision()));
        response.setRiSampleLevelList(sampleRelations);
        return response;
    }

    public RiMaster getRiMasterDefultBasedOnRiSetup(RiSetup riSetup, String partNumber, String supplier, String siteCode,
                                                    String manufacturer, String partFamily, String businessUnit, String partRevision){
        RiMaster riMaster = new RiMaster();
        if("S".equals(riSetup.getAutoSampKeyRel())){
            riMaster.setPartNumber(partNumber);
            riMaster.setSupplier(supplier);
            riMaster.setSiteCode(siteCode);
        }
        else if("M".equals(riSetup.getAutoSampKeyRel())){
            riMaster.setPartNumber(partNumber);
            riMaster.setManufacturer(manufacturer);
        }
        else if("B".equals(riSetup.getAutoSampKeyRel())){
            riMaster.setPartNumber(partNumber);
            riMaster.setSupplier(supplier);
            riMaster.setSiteCode(siteCode);
            riMaster.setManufacturer(manufacturer);
        }
        else if("O".equals(riSetup.getAutoSampKeyRel())){
            riMaster.setManufacturer(manufacturer);
        }
        else if("F".equals(riSetup.getAutoSampKeyRel())){
            riMaster.setSupplier(supplier);
            riMaster.setSiteCode(siteCode);
            riMaster.setPartFamily(partFamily);
        }
        if(isNull(riMaster.getSiteCode())){
            riMaster.setSiteCode(userInfo.getDefaultSiteCode());
        }

        riMaster.setPartRevision(partRevision);
        riMaster.setUseAsFirstRcpt("F");
        riMaster.setUseAsSkipLot("T");
        riMaster.setForceFOnNextR("F");
        riMaster.setAllowSkipLotTmpl("T");
        riMaster.setRStatus("A");
        riMaster.setBusinessUnit(businessUnit);

        return riMaster;
    }

    private void validateCommCritInput(CreateOrUpdateRICommonDTO request) throws Exception {

        if(isNullorEmpty(request.getCriteriaCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCriteriaCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(isNullorEmpty(request.getBusinessUnit())) {
            throw new Exception("Business Unit input must be provided.");
        }
        if(isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(!"I".equals(request.getrStatus())) {
            if(isNullorEmpty(request.getSamplingMethod())) {
                throw new Exception("Sampling Method must be provided");
            }
            if(request.getSamplingQtyOrPercent() == null && (!request.getrStatus().equals("I"))) {
                throw new Exception("Sampling quantity or Percent value must be provided.");
            }
            if(request.getAqlLevel() == null && (!request.getSamplingMethod().equals("%"))) {
                throw new Exception("AQL level must be specified for the given sampling method.");
            }
            if(isNullorEmpty(request.getInspectionLevel()) && (!request.getSamplingMethod().equals("%"))) {
                throw new Exception("Inspection level must be specified for the given sampling method.");
            }
            int minDecimalPrecision = request.getMinimumDecimalPrecision();
            if(minDecimalPrecision < 1 || minDecimalPrecision > 6) {
                throw new Exception("Minimum decimal precision value must be between 1 and 6.");
            }
            if(request.getMinimumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMinimumCharacteristic()))) {
                throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getNegativeToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getNegativeToleranceCharacteristic()))) {
                throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getTargetCharacteristic() != null && (!validateToleranceCharacteristics(request.getTargetCharacteristic()))) {
                throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getBilateralToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getBilateralToleranceCharacteristic()))) {
                throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getMaximumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMaximumCharacteristic()))) {
                throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getPositiveToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getPositiveToleranceCharacteristic()))) {
                throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
        }
    }

    private static boolean validateToleranceCharacteristics(BigDecimal inputVal) {
        BigDecimal minimumValue = BigDecimal.valueOf(-9999999.999999);
        BigDecimal maximumValue = BigDecimal.valueOf(9999999.999999);
        boolean isValidValue=false;
        if(inputVal != null) {
            isValidValue = (inputVal.compareTo(minimumValue) >= 0 &&
                    inputVal.compareTo(maximumValue) <= 0);
        }
        return isValidValue;
    }

    private void updateAndSaveRiCommonCriteria(CreateOrUpdateRICommonDTO request, RiCommCrit commonCriteria) throws Exception {
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        commonCriteria.setAccountability(request.getAccountabilityType());
        commonCriteria.setAllowAttributeSpecs(request.getShowMeasurementLimits());
        commonCriteria.setAql(request.getAqlLevel());
        commonCriteria.setCritRev(commonCriteria.getCritRev() + 1);
        commonCriteria.setCritDesc(request.getCriteriaDescription());
        commonCriteria.setMeasurementReq(request.getMeasurementReq());
        commonCriteria.setCritDate(now);  //Date revised
        commonCriteria.setWhoModified("system");
        commonCriteria.setSpecMin(request.getMinimumCharacteristic());
        commonCriteria.setSpecMax(request.getMaximumCharacteristic());
        commonCriteria.setTarget(request.getTargetCharacteristic());
        commonCriteria.setPositiveTolerance(request.getPositiveToleranceCharacteristic());
        commonCriteria.setNegativeTolerance(request.getNegativeToleranceCharacteristic());
        commonCriteria.setBilateralTolerance(request.getBilateralToleranceCharacteristic());
        commonCriteria.setPlanCode(request.getSamplingMethod());
        commonCriteria.setFirstarticle(request.getAppliesToFirstArticle());
        commonCriteria.setPeriodicInsp(request.getAppliesToPeriodicInspection());
        commonCriteria.setAppliesToCertify(request.getAppliesToCertified());
        commonCriteria.setSourceInsp(request.getAppliesToSourceInspection());
        commonCriteria.setMachineCapable("F");
        commonCriteria.setMachineDataRetrievalMethod("S");
        commonCriteria.setLotByLot(request.getAppliesToStandardLot());
        commonCriteria.setClassification(request.getClassificationCode());
        commonCriteria.setInspectionLevel(request.getInspectionLevel());
        commonCriteria.setPercentQty(request.getSamplingQtyOrPercent());
        commonCriteria.setSkillLevel(request.getSkillLevel());
        commonCriteria.setEngineering(request.getAppliesToEngineering());
        //commonCriteria.setRework(request.getAppliesToRework());
        commonCriteria.setDefectLocation(request.getDefectLocation());
        commonCriteria.setReferenceLocation(request.getReferenceLocation());
        commonCriteria.setMeasurementType(request.getMeasurementType());
        commonCriteria.setToleranceType(request.getToleranceControl());
        commonCriteria.setPreloadQtyType(request.getPreLoadQtyType());
        if (request.getSpecificRowsPerPiece() == 0) {
            commonCriteria.setNumberRowsPerPiece(null);
        } else {
            commonCriteria.setNumberRowsPerPiece(Long.valueOf(request.getSpecificRowsPerPiece()));
        }
        commonCriteria.setToolNumbersRequired(request.getRequireAssetNumberEntry());
        commonCriteria.setMinimumNumberToolsRequired(Long.valueOf(request.getMinimumNumberOfAssetsRequired()));
//        commonCriteria.setRequireRevision(request.getRequireRevision());
//        commonCriteria.setPrvntIfPriorCritIncmp(request.getPrvntProcessingIfPriorCritAreIncomplete());
        commonCriteria.setMinimumDecimalPrecision(Long.valueOf(request.getMinimumDecimalPrecision()));
//        if(commonCriteria.getCritCodeOrder() == null) {
//            commonCriteria.setCritCodeOrder(0L);
//        }
        commonCriteria.setInstMtsn(0L);
        if(!isNullorEmpty(request.getCriteriaInstruction())) {
            long mtsn = memosDAO.updateMemo("RI", request.getCriteriaInstruction(),
                    request.getBusinessUnit(),
                    commonCriteria.getInstMtsn() == null ? 0 : commonCriteria.getInstMtsn());
            commonCriteria.setInstMtsn(mtsn);
        }

//        commonCriteria.setReviewCommentsMtsn(0L);
//        if(!StringHelper.isNullorEmpty(request.getReviewApprovalComments())) {
//            long mtsn = memosDAO.updateMemo("IP", request.getReviewApprovalComments(),
//                    request.getBusinessUnit(),
//                    commonCriteria.getReviewCommentsMtsn() == null ? 0 : commonCriteria.getReviewCommentsMtsn());
//            commonCriteria.setReviewCommentsMtsn(mtsn);
//        }


        commonCriteria.setCritStatus("N");
//        commonCriteria.setCompletedBy(null);
//        commonCriteria.setDateCompleted(null);
        commonCriteria.setApprovedBy(null);
        commonCriteria.setDateApproved(null);

        Long instMtsnForHist = memoService.copyMemoForHistRecord("RI", commonCriteria.getBusinessUnit(), commonCriteria.getInstMtsn() == null ? 0 : commonCriteria.getInstMtsn());
        //Long reviewMtsnForHist = memoService.copyMemoForHistRecord("IP", commonCriteria.getBusinessUnit(), commonCriteria.getReviewCommentsMtsn() == null ? 0 : commonCriteria.getReviewCommentsMtsn());

        RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
        if ("F".equals(riSetup.getReqCritApproval())) {
            commonCriteria.setDateApproved(now);
            commonCriteria.setCritStatus("A");
            commonCriteria.setApprovedBy("system");
//            commonCriteria.setCompletedBy("system");
//            commonCriteria.setDateCompleted(now);
        } else {
            commonCriteria.setDateApproved(null);
            commonCriteria.setCritStatus("W");
            commonCriteria.setApprovedBy(null);
//            commonCriteria.setCompletedBy("system");
//            commonCriteria.setDateCompleted(now);
        }
        if(commonCriteria.getRiCommCritPk() == 0){
            riCommCritDAO.saveRiCommonCriteriaAndHist(commonCriteria, true, request.getRequiredAssetsList(), instMtsnForHist);
        } else {
            riCommCritDAO.saveRiCommonCriteriaAndHist(commonCriteria, false, request.getRequiredAssetsList(), instMtsnForHist);
        }
    }

    public BaseDTO updateRICommonCriteria(CreateOrUpdateRICommonDTO request) throws Exception {
        BaseDTO response = null;

        validateCommCritInput(request);
        request.setCriteriaCode(request.getCriteriaCode().trim().toUpperCase());

        List<String> businessUnitList =  new ArrayList<>(1);
        businessUnitList.add(request.getBusinessUnit());


        RiCommCrit commonCriteria = riCommCritDAO.getRiCommonCriteria(request.getCriteriaCode(), businessUnitList);
        if(commonCriteria == null) {
            RiCommCritHist commonCriteriaHist = riCommCritDAO.getRiCommonCriteriaHistRecord(request.getCriteriaCode(), request.getBusinessUnit());
            if(commonCriteriaHist != null){
                throw new IllegalStateException("Inactive criteria already exists for the business unit.");
            }
            commonCriteria = new RiCommCrit();
            commonCriteria.setCritCode(request.getCriteriaCode());
            commonCriteria.setBusinessUnit(request.getBusinessUnit());
            commonCriteria.setCritRev(0L);
        }
//        else if (commCriteriaList.size() == 1) {
//            commonCriteria = commCriteriaList.get(0);
//        } else {
//            throw new IllegalStateException("Bad data in the database. The criteria already exists for the business unit multiple times.");
//        }
        if("I".equals(request.getrStatus())) {
            riCommCritDAO.deleteRiCommonCriteria(commonCriteria);
        } else {
            updateAndSaveRiCommonCriteria(request, commonCriteria);
        }
        response = new BaseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setMessage("Criteria Update Request Successful");
        return response;
    }

    private void validateSpecificCritInput(CreateOrUpdateRISpecificDTO request) throws Exception {

        if(isNullorEmpty(request.getCriteriaCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCriteriaCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(isNullorEmpty(request.getBusinessUnit())) {
            throw new Exception("Business Unit input must be provided.");
        }
        if(isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(!"I".equals(request.getrStatus())) {
            if(isNullorEmpty(request.getSamplingMethod())) {
                throw new Exception("Sampling Method must be provided");
            }
            if(request.getSamplingQtyOrPercent() == null && (!request.getrStatus().equals("I"))) {
                throw new Exception("Sampling quantity or Percent value must be provided.");
            }
            if(request.getAqlLevel() == null && (!request.getSamplingMethod().equals("%"))) {
                throw new Exception("AQL level must be specified for the given sampling method.");
            }
            if(isNullorEmpty(request.getInspectionLevel()) && (!request.getSamplingMethod().equals("%"))) {
                throw new Exception("Inspection level must be specified for the given sampling method.");
            }
            int minDecimalPrecision = request.getMinimumDecimalPrecision();
            if(minDecimalPrecision < 1 || minDecimalPrecision > 6) {
                throw new Exception("Minimum decimal precision value must be between 1 and 6.");
            }
            if(request.getMinimumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMinimumCharacteristic()))) {
                throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getNegativeToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getNegativeToleranceCharacteristic()))) {
                throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getTargetCharacteristic() != null && (!validateToleranceCharacteristics(request.getTargetCharacteristic()))) {
                throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getBilateralToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getBilateralToleranceCharacteristic()))) {
                throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getMaximumCharacteristic() != null && (!validateToleranceCharacteristics(request.getMaximumCharacteristic()))) {
                throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getPositiveToleranceCharacteristic() != null && (!validateToleranceCharacteristics(request.getPositiveToleranceCharacteristic()))) {
                throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
        }
    }

    private void updateAndSaveRiSpecificCriteria(CreateOrUpdateRISpecificDTO request, RiCriteria specificCriteria) throws Exception {
        RiCriteria riCriteriaOriginal = specificCriteria.clone();
        Date now = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
        specificCriteria.setAccountability(request.getAccountabilityType());
        specificCriteria.setAllowAttributeSpecs(request.getShowMeasurementLimits());
        specificCriteria.setAql(request.getAqlLevel());
        specificCriteria.setCritRev(specificCriteria.getCritRev() + 1);
        specificCriteria.setCritDesc(request.getCriteriaDescription());
        specificCriteria.setMeasurementReq(request.getMeasurementReq());
        specificCriteria.setCritDate(now);  //Date revised
        specificCriteria.setWhoModified("system");
        specificCriteria.setSpecMin(request.getMinimumCharacteristic());
        specificCriteria.setSpecMax(request.getMaximumCharacteristic());
        specificCriteria.setTarget(request.getTargetCharacteristic());
        specificCriteria.setPositiveTolerance(request.getPositiveToleranceCharacteristic());
        specificCriteria.setNegativeTolerance(request.getNegativeToleranceCharacteristic());
        specificCriteria.setBilateralTolerance(request.getBilateralToleranceCharacteristic());
        specificCriteria.setPlanCode(request.getSamplingMethod());
        specificCriteria.setFirstarticle(request.getAppliesToFirstArticle());
        specificCriteria.setPeriodicInsp(request.getAppliesToPeriodicInspection());
        specificCriteria.setAppliesToCertify(request.getAppliesToCertified());
        specificCriteria.setSourceInsp(request.getAppliesToSourceInspection());
        specificCriteria.setMachineCapable("F");
        specificCriteria.setMachineDataRetrievalMethod("S");
        specificCriteria.setLotByLot(request.getAppliesToStandardLot());
        specificCriteria.setClassification(request.getClassificationCode());
        specificCriteria.setInspectionLevel(request.getInspectionLevel());
        specificCriteria.setPercentQty(request.getSamplingQtyOrPercent());
        specificCriteria.setSkillLevel(request.getSkillLevel());
        specificCriteria.setEngineering(request.getAppliesToEngineering());
        //specificCriteria.setRework(request.getAppliesToRework());
        specificCriteria.setDefectLocation(request.getDefectLocation());
        specificCriteria.setReferenceLocation(request.getReferenceLocation());
        specificCriteria.setMeasurementType(request.getMeasurementType());
        specificCriteria.setToleranceType(request.getToleranceControl());
        specificCriteria.setPreloadQtyType(request.getPreLoadQtyType());
        specificCriteria.setNumberRowsPerPiece(Long.valueOf(request.getSpecificRowsPerPiece()));
        specificCriteria.setToolNumbersRequired(request.getRequireAssetNumberEntry());
        specificCriteria.setMinimumNumberToolsRequired(Long.valueOf(request.getMinimumNumberOfAssetsRequired()));
//        specificCriteria.setRequireRevision(request.getRequireRevision());
//        specificCriteria.setPrvntIfPriorCritIncmp(request.getPrvntProcessingIfPriorCritAreIncomplete());
        specificCriteria.setMinimumDecimalPrecision(Long.valueOf(request.getMinimumDecimalPrecision()));
//        if(specificCriteria.getCritCodeOrder() == null) {
//            specificCriteria.setCritCodeOrder(0L);
//        }
        specificCriteria.setInstMtsn(0L);
        if(!isNullorEmpty(request.getCriteriaInstruction())) {
            long mtsn = memosDAO.updateMemo("RI", request.getCriteriaInstruction(),
                    request.getBusinessUnit(),
                    specificCriteria.getInstMtsn() == null ? 0 : specificCriteria.getInstMtsn());
            specificCriteria.setInstMtsn(mtsn);
        }

        specificCriteria.setCritStatus("N");
        specificCriteria.setApprovedBy(null);
        specificCriteria.setDateApproved(null);

        specificCriteria.setRStatus(request.getrStatus());
        specificCriteria.setPeriodType(request.getPeriodType());
        specificCriteria.setPartNumber(request.getPartNumber());
        specificCriteria.setPartRevision(request.getPartRevision());
        specificCriteria.setSupplier(request.getSupplier());
        specificCriteria.setSiteCode(request.getSiteCode());
        specificCriteria.setCustomerNumber(request.getCustomerNumber());
        specificCriteria.setManufacturer(request.getManufacturer());
        specificCriteria.setPoNumber(request.getPoNumber());
        specificCriteria.setPoLine(request.getPoLine());
        specificCriteria.setFrequency(request.getFrequency());
        specificCriteria.setFrequencyType(request.getFrequencyType());
        specificCriteria.setQuantityType(request.getQuantityType());
        specificCriteria.setQuantity(request.getQuantity());
        specificCriteria.setDateExpires(request.getDateExpires());
        specificCriteria.setDateNextLoad(request.getDateNextLoad());
        specificCriteria.setQuantityCount(request.getQuantityCount());
        specificCriteria.setComponentPartNumber(request.getComponentPartNumber());

        RiSetup riSetup = riCriteriaDAO.getRiSetup( request.getBusinessUnit() );
        if ("F".equals(riSetup.getReqCritApproval())) {
            specificCriteria.setDateApproved(now);
            specificCriteria.setCritStatus("A");
            specificCriteria.setApprovedBy("system");
        } else {
            specificCriteria.setDateApproved(null);
            specificCriteria.setCritStatus("W");
            specificCriteria.setApprovedBy(null);
        }
        if(specificCriteria.getRiCriteriaPk() == 0){
            riCriteriaDAO.saveUpdateRiSpecCriteria(specificCriteria, true, request.getRequiredAssetsList());
        } else {
            riCriteriaDAO.saveUpdateRiSpecCriteria(specificCriteria, false, request.getRequiredAssetsList());
            //save old record as inactive
            if(riCriteriaOriginal != null) {
                riCriteriaOriginal.setRStatus("I");
                riCriteriaOriginal.setRiCriteriaPk(0);
                if(riCriteriaOriginal.getInstMtsn() == null){
                    riCriteriaOriginal.setInstMtsn(0L);
                } else {
                    Long instMtsnHist = memoService.copyMemoForHistRecord("RI", riCriteriaOriginal.getBusinessUnit(), riCriteriaOriginal.getInstMtsn());
                    riCriteriaOriginal.setInstMtsn(instMtsnHist);
                }
                riCriteriaDAO.saveOrUpdate(riCriteriaOriginal);
            }
        }
    }

    public BaseDTO updateRISpecificCriteria(CreateOrUpdateRISpecificDTO request) throws Exception {
        BaseDTO response = null;

        validateSpecificCritInput(request);
        request.setCriteriaCode(request.getCriteriaCode().trim().toUpperCase());

        List<String> businessUnitList =  new ArrayList<>(1);
        businessUnitList.add(request.getBusinessUnit());


        RiCriteria specificCriteria = riCriteriaDAO.getRiSpecCriteriaMaxRevRecord(request.getCriteriaCode(), request.getBusinessUnit());
        if(specificCriteria == null) {
            specificCriteria = new RiCriteria();
            specificCriteria.setCritCode(request.getCriteriaCode());
            specificCriteria.setBusinessUnit(request.getBusinessUnit());
            specificCriteria.setCritRev(0L);
        }
        if("I".equals(request.getrStatus())) {
            specificCriteria.setRStatus("I");
            riCriteriaDAO.saveUpdateRiSpecCriteria(specificCriteria, false, request.getRequiredAssetsList());
        } else {
            updateAndSaveRiSpecificCriteria(request, specificCriteria);
        }
        response = new BaseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setMessage("Criteria Update Request Successful");
        return response;
    }

    public boolean canDeleteRiCommonCritList(String critCode,List<String> businessUnits) {

        boolean response;
        List<RiClauseToCrit> clauseToCritList = criteriaDAO.getCriteriaCodeRelationList(RiClauseToCrit.class,critCode,businessUnits);
        response = clauseToCritList.isEmpty() ? true : false;
        if (!response) {
            return response;
        }
        List<RiCommToCrit> commToCritList = criteriaDAO.getCriteriaCodeRelationList(RiCommToCrit.class,critCode,businessUnits);
        response = commToCritList.isEmpty() ? true : false;
        if (!response) {
            return response;
        }
        List<RiPgrpToCrit> pgrpToCritList = criteriaDAO.getCriteriaCodeRelationList(RiPgrpToCrit.class,critCode,businessUnits);
        response = pgrpToCritList.isEmpty() ? true : false;

        return response;
    }

}
