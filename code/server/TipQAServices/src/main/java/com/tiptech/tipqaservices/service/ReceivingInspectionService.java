// LINT_TAG B4C4F5E72401F48701E54180565ABB0F338DD8ABC35BE2D9644265ABB1BCF8C3
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.dao.GAutoLevelDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLettersDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSubtiersDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.GWarehouseToItemRelDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.PurchasingDetailDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiCommCritDAO;
import com.tiptech.tipqadatamodel.dao.RiCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.RiFirstArticleDAO;
import com.tiptech.tipqadatamodel.dao.RiMasterDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.RiReceiverClauseDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.RiResultDAO;
import com.tiptech.tipqadatamodel.dao.RiSerialsDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.RiSkipLotTmplDAO;
import com.tiptech.tipqadatamodel.dao.RiToolUsageDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SnUpperLevelDAO;
import com.tiptech.tipqadatamodel.dao.SpcDAO;
import com.tiptech.tipqadatamodel.dao.SrReceiverDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartCertificationsDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.UiLayoutDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GStandardDeviation;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSubtiers;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.ReceiverResult;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiMaintainLocByInspDTO;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiNumCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPriority;
import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiReceiverClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSubTierAssoAudit;
import com.tiptech.tipqadatamodel.domain.RiSubTierAssociation;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedSubTierListRequestDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedSubTierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.ExportItemDTO;
import com.tiptech.tipqadatamodel.dto.FindFormNCRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiTransactListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.PoLineClauseCodeRelationDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqadatamodel.dto.RIMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverAutomationStatus;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiAuxIdentInfoDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaForLotCertiReportDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiLotCertificationLetterReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiMaintainLocByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiModifyKeyDataUpdateDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityWithNamesDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordAuditListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiSpecificCriteriaHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactHistListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactWithInventoriesDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleRiSpecCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveRiSubTierAssociationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import com.tiptech.tipqadatamodel.dto.UpdateAssociatedInventoriesRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateRiSpecCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.as9102DTO;
import com.tiptech.tipqadatamodel.dto.as9102form1DTO;
import com.tiptech.tipqadatamodel.dto.as9102form2DTO;
import com.tiptech.tipqadatamodel.dto.as9102form3DTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaMultiReqToolListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaReqToolDTO;
import com.tiptech.tipqadatamodel.interfaces.MasterKeySelectIF;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.QIFValidator;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.FindSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetRiTransactListRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.MilStdCriteriaDTO;
import com.tiptech.tipqaservices.dto.NcCustomElementDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementResponseDTO;
import com.tiptech.tipqaservices.dto.QIFUploadDTO;
import com.tiptech.tipqaservices.dto.RIBlankCritInsertRequestDTO;
import com.tiptech.tipqaservices.dto.RIBlankCritModRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaAuxRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaAuxResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaInsertRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.RIDeleteCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.RIFirstArticleRequestDTO;
import com.tiptech.tipqaservices.dto.RIFirstArticleResponseDTO;
import com.tiptech.tipqaservices.dto.RIIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.RIInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import com.tiptech.tipqaservices.dto.RIPurchaseDetailResponseDTO;
import com.tiptech.tipqaservices.dto.RISetupRequestDTO;
import com.tiptech.tipqaservices.dto.RISetupVersionRequestDTO;
import com.tiptech.tipqaservices.dto.RITransactInventoryRequestDTO;
import com.tiptech.tipqaservices.dto.RITransactListRequestDTO;
import com.tiptech.tipqaservices.dto.RITransactListResponseDTO;
import com.tiptech.tipqaservices.dto.RITransactSplitRequestDTO;
import com.tiptech.tipqaservices.dto.RecordToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ReprocessForAutomationReqDTO;
import com.tiptech.tipqaservices.dto.ReprocessForAutomationRespDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCritReqToolsValidationResponseDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaReqToolListRequestDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaReqToolListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCustomDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiMaintainLocByInspListResponseDTO;
import com.tiptech.tipqaservices.dto.RiMassReassignRequestDTO;
import com.tiptech.tipqaservices.dto.RiMassReassignResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterRequestDTO;
import com.tiptech.tipqaservices.dto.RiMasterResponseDTO;
import com.tiptech.tipqaservices.dto.RiMasterSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiNcHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.RiNcHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.RiNumCustDataCalcHistDTO;
import com.tiptech.tipqaservices.dto.RiPriorityByInspListResponseDTO;
import com.tiptech.tipqaservices.dto.RiPriorityDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RiPriorityListResponseDTO;
import com.tiptech.tipqaservices.dto.RiPriorityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiPriorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiRecordAuditListRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordLocationUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiRecordPriorityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiRecordPriorityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RiResultSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RiSampleLevelSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotTmplUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiSkipLotTmplUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RiTransactHistListRequestDTO;
import com.tiptech.tipqaservices.dto.RiTransactUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RiTransactUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRiCommentRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRiCommentResponseDTO;
import com.tiptech.tipqaservices.dto.SaveRiNumCustomDataCalcHistRequestDTO;
import com.tiptech.tipqaservices.dto.SaveRiSubtierSuppliersRequestDTO;
import com.tiptech.tipqaservices.dto.SelectSiRecordRequestDTO;
import com.tiptech.tipqaservices.dto.SelectSiRecordResponseDTO;
import com.tiptech.tipqaservices.dto.SrReceiverUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrReceiverUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateSiRecordTotalQtyRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.w3c.dom.Document;
import org.xml.sax.InputSource;

import javax.imageio.ImageIO;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.servlet.ServletContext;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.io.Reader;
import java.io.StringReader;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.Clob;
import java.sql.SQLException;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.SortedSet;
import java.util.TreeSet;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.removeTrailingBrTagsFromText;
import static com.tiptech.tipqadatamodel.util.StringHelper.stringToSQLString;
import static java.util.Map.Entry.comparingByValue;
import static java.util.Objects.isNull;
import static java.util.stream.Collectors.toMap;

//import com.tiptech.tipqadatamodel.interfaces.MasterKeySelectIF;

@Service(value = "ReceivingInspectionService")
@Scope("singleton")
public class ReceivingInspectionService {

    final static Logger logger = LogManager.getLogger(ReceivingInspectionService.class);

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GAqlSampleDAO gAqlSampleDAO;

    @Autowired
    private GAutoLevelDAO gAutoLevelDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private ItemMasterService itemMasterService;

    @Autowired
    private DefectCodesDAO defectCodesDAO;

    @Autowired
    private GOperationStatusDAO gOperationStatusDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GSampleLettersDAO gSampleLettersDAO;

    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;

    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private PurchasingDetailDAO purchasingDetailDAO;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private ReportService reportService;

    @Autowired
    private RiCommCritDAO riCommCritDAO;

    @Autowired
    private RiCriteriaDAO riCriteriaDAO;

    @Autowired
    private RiFirstArticleDAO riFirstArticleDAO;

    @Autowired
    private RiMasterDAO riMasterDAO;

    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;

    @Autowired
    private RiResultDAO riResultDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private RiSkipLotTmplDAO riSkipLotTmplDAO;

    @Autowired
    private RiToolUsageDAO riToolUsageDAO;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SrReceiverDAO srReceiverDAO;

    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Autowired
    private UiLayoutDAO uiLayoutDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    @Autowired
    private RiReceiverClauseDAO riReceiverClauseDAO;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private QIFService qifService;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private GVendorSubtiersDAO gVendorSubtiersDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private GWarehouseToItemRelDAO gWarehouseToItemRelDAO;

    @Autowired
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;

    @Autowired
    private SupplierPartCertificationsDAO supplierPartCertificationsDAO;

    @Autowired
    private GManufacturerDAO gManufacturerDAO;

    @Autowired
    private LocationDAO locationDAO;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;

    @Autowired
    LookupService lookupService;

    @Autowired
    private RiSerialsDAO riSerialsDAO;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private SpcDAO spcDAO;

    @Autowired
    private SpcService spcService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private ToolUsageService toolUsageService;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    private void transactMinInfo(RiTransact rt, RiRecord riRecord) throws Exception {
        if(StringUtils.isEmpty(rt.getReceiverNum())) {
            rt.setReceiverNum(riRecord.getReceiverNum());
        }
        if(StringUtils.isEmpty(rt.getPartNumber())) {
            rt.setPartNumber(riRecord.getPartNumber());
        }
        if(StringUtils.isEmpty(rt.getBusinessUnit())) {
            rt.setBusinessUnit(riRecord.getBusinessUnit());
        }
        if(StringUtils.isEmpty(rt.getManufacturer())) {
            rt.setManufacturer(riRecord.getManufacturer());
        }
        if(StringUtils.isEmpty(rt.getUidConfirmed())) {
            rt.setUidConfirmed("F");
        }
        if(StringUtils.isEmpty(rt.getUsedInReceipt())) {
            rt.setUsedInReceipt("F");
        }
        if(StringUtils.isEmpty(rt.getRStatus())) {
            rt.setRStatus("A");
        }
        if(rt.getDateTransact() == null) {
            rt.setDateTransact(dateUtils.getCurrentUTCDate());
        }
        if(rt.getQtySn() == null) {
            rt.setQtySn(BigDecimal.ONE);
        }
        if(StringUtils.isEmpty(rt.getAction())) {
            rt.setAction("O");
        }

        if (rt.getShelfLifeExpire() == null && !isNull(riRecord.getDateRec()) && !isNull(riRecord.getPartNumber())) {
            GItemMaster gItemMaster = itemDAO.getGItemMaster(riRecord.getPartNumber(), riRecord.getBusinessUnit());
            rt.setShelfLifeExpire(calculateShelfLifeExpirationDate(riRecord.getDateRec(), gItemMaster));
        }
    }

    private void copyClause(Session session, long risn, String businessUnit, String clauseCode, Long srcMtsn, String srcBusinessUnit, Long srcAttachmentGrp) throws Exception {
        RiReceiverClause riClause = riReceiverClauseDAO.getClauseCode(risn, businessUnit, clauseCode);
        if (riClause == null) {
            /** Did not come from Interface */
            riClause = new RiReceiverClause();
            riClause.setRisn(risn);
            riClause.setBusinessUnit(businessUnit);
            riClause.setOrigBusinessUnit(srcBusinessUnit);
            riClause.setClauseCode(clauseCode);
            if(srcMtsn != null) {
                long newMtsn = memosDAO.copyMemo(session, "RI", srcMtsn, srcBusinessUnit, "RI", businessUnit);
                riClause.setClauseMtsn(newMtsn);
            } else {
                riClause.setClauseMtsn(0L);
            }
            if(srcAttachmentGrp != null) {
                long newAttachmentGrp = attachmentsDAO.copyAttachmentGroup(session, "RI", srcAttachmentGrp, srcBusinessUnit, "RI", businessUnit);
                riClause.setAttachmentGrp(newAttachmentGrp);
            } else {
                riClause.setAttachmentGrp(0L);
            }
            session.saveOrUpdate(riClause);
        }
    }

    private RiNumResult buildNumResult(Long risn, String busUnit, String piece, String critCode, Long critSn, String critType, String measureType, String serial, boolean isFromInterface) throws Exception {
        RiNumResult nr = new RiNumResult();
        nr.setRisn(risn);
        nr.setBusinessUnit(busUnit);
        nr.setRStatus("A");
        nr.setPiece(piece);
        nr.setCritCode(critCode);
        nr.setCritSn(!isNull(critSn) ? critSn : 0L);
        nr.setCritType(critType);
        nr.setMeasurementType(measureType);
        nr.setSerialNum(serial);
        nr.setWhoModified(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
        nr.setDateModified(dateUtils.getCurrentUTCDate());

        return nr;
    }

    private String getTransactSerial(List<RiTransact> tlist, int idx) {
        String res = null;
        if(idx < tlist.size()) {
            res = tlist.get(idx).getBeginningSn();
        }
        return res;
    }

    private void getNumResults(Session session, boolean doSave, List<RiNumResult> numList, ReceiverResult riResult, InspectionPlanDTO dto, List<RiTransact> transactList, long risn, boolean isFromInterface) throws Throwable {
        int iPiece = 0;
        RiNumResult nr;
        if ("X".equals(riResult.getCritType())) {
            nr = buildNumResult(risn, riResult.getBusinessUnit(), null, riResult.getCritCode(), riResult.getCritSn(),
                    "X", "A", null, isFromInterface);
            numList.add(nr);
            return;
        }
        long sampSize = 0;
        if(riResult.getSampleSize() != null) {
            if (!"1".equals(dto.getPreloadQtyType())) {
                BigDecimal sampleSize = riResult.getSampleSize();
                sampleSize.setScale(0, RoundingMode.CEILING);
                sampSize = sampleSize.longValue();
            } else {
                sampSize = riResult.getSampleSize().longValue();
            }
        }
        if(sampSize < 1) {
            sampSize = 1;
        }
        switch(dto.getPreloadQtyType()) {
            case "1":
                nr = buildNumResult(risn, riResult.getBusinessUnit(), null,
                        riResult.getCritCode(), riResult.getCritSn(), riResult.getCritType(),
                        dto.getMeasurementType(), null, isFromInterface);
                if(doSave) {
                    riResultDAO.saveRiNumResult(session, nr);
                    addNewRiNumCustomDataCalc(dto, nr, isFromInterface);
                }
                numList.add(nr);
                break;
            case "M":
                for(int i = 0; i < sampSize; i++) {
                    iPiece++;
                    String piece = String.format("%03d", iPiece);
                    nr = buildNumResult(risn, riResult.getBusinessUnit(), piece,
                            riResult.getCritCode(), riResult.getCritSn(), riResult.getCritType(),
                            dto.getMeasurementType(), getTransactSerial(transactList, i), isFromInterface);
                    if(doSave) {
                        riResultDAO.saveRiNumResult(session, nr);
                    addNewRiNumCustomDataCalc(dto, nr, isFromInterface);
                    }
                    numList.add(nr);
                }
                break;
            case "S":
                long rowsPerPiece = 1;
                if(dto.getNumberRowsPerPiece() != null) {
                    rowsPerPiece = dto.getNumberRowsPerPiece();
                }
                if(rowsPerPiece < 1) {
                    rowsPerPiece = 1;
                }
                for(int i = 0; i < sampSize; i++) {
                    iPiece++;
                    String piece = String.format("%03d", iPiece);
                    String serial = getTransactSerial(transactList, i);
                    for(long j = 0; j < rowsPerPiece; j++) {
                        nr = buildNumResult(risn, riResult.getBusinessUnit(), piece,
                                riResult.getCritCode(), riResult.getCritSn(), riResult.getCritType(),
                                dto.getMeasurementType(), serial, isFromInterface);
                        if(doSave) {
                            riResultDAO.saveRiNumResult(session, nr);
                            addNewRiNumCustomDataCalc(dto, nr, isFromInterface);
                        }
                        numList.add(nr);
                    }
                }
                break;
            default:
                break;
        }

    }

    private String getCurrentLevel(Session session, String planCode, String busUnit, RiMaster riMaster, RiSetup riSetup) throws Throwable {
        String currentLevel = null;
        switch(planCode) {
            case "%":
                return null;
            case "F":
                return null;
            case "AUTO":
                if(riMaster != null) {
                    RiSampLevel sl = null;
                    if(session != null) {
                        sl = receivingDAO.getRiSampLevel(session, riMaster.getRiMasterPk(), planCode, busUnit);
                    } else {
                        sl = receivingDAO.getRiSampLevel(riMaster.getRiMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = riSetup.getRiInitAutoLevel();
                }
                break;
            case "Z14":
                if(riMaster != null) {
                    RiSampLevel sl = null;
                    if(session != null) {
                        sl = receivingDAO.getRiSampLevel(session, riMaster.getRiMasterPk(), planCode, busUnit);
                    } else {
                        sl = receivingDAO.getRiSampLevel(riMaster.getRiMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = riSetup.getZ14InitSampLvl();
                }
                break;
            case "1916":
                if(riMaster != null) {
                    RiSampLevel sl = null;
                    if(session != null) {
                        sl = receivingDAO.getRiSampLevel(session, riMaster.getRiMasterPk(), planCode, busUnit);
                    } else {
                        sl = receivingDAO.getRiSampLevel(riMaster.getRiMasterPk(), planCode, busUnit);
                    }
                    currentLevel = (sl == null ? null : sl.getCurrLevel());
                }
                if(currentLevel == null) {
                    currentLevel = "1916N";
                }
                break;
            default:
                break;
        }

        return currentLevel;
    }

    private String getInspectionLevel(Session session, String planCode, String currentLevel, String businessUnit, InspectionPlanDTO dto) {
        String inspectLevel = null;
        switch(planCode) {
            case "%":
            // this continues to F as neither has an inspection level
            case "F":
                break;
            case "AUTO":
            // this continues to Z14, as inspection level is set the same
            case "Z14":
                if(StringUtils.isEmpty(dto.getInspectionLevel())) {
                    GAutoLevel autoLevel = null;
                    if(session != null) {
                        autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                    } else {
                        autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                    }
                    inspectLevel = (autoLevel == null ? null : autoLevel.getInspectionLevel());
                } else {
                    inspectLevel = dto.getInspectionLevel();
                }
                break;
            case "1916":
                if(StringUtils.equals(currentLevel, "1916N")) {
                    inspectLevel = dto.getInspectionLevel();
                } else {
                    List<GAutoLevel> milLevels;
                    if(session != null) {
                        milLevels = gAutoLevelDAO.get1916Levels(session, businessUnit);
                    } else {
                        milLevels = gAutoLevelDAO.get1916Levels(businessUnit);
                    }
                    // find index of currentLevel
                    int idx = 0;
                    for(idx = 0; idx < milLevels.size(); idx++) {
                        if(dto.getInspectionLevel().equals(milLevels.get(idx).getAutoLevel())) {
                            break;
                        }
                    }
                    if(StringUtils.equals(currentLevel, "1916R")) {
                        idx++;
                    } else {
                        idx--;
                    }
                    inspectLevel = milLevels.get(idx).getPlanCode();

                }

                break;
            default:
                inspectLevel = dto.getInspectionLevel();
                break;
        }
        return inspectLevel;
    }

    private BigDecimal getAql(Session session, String planCode, String currentLevel, String businessUnit, InspectionPlanDTO dto) {
        BigDecimal aql = null;
        switch(planCode) {
            case "%":
            // this continues to F as neither has an inspection level
            case "F":
                break;
            case "AUTO":
            // this continues to Z14, as inspection level is set the same
            case "Z14":
                if(dto.getAql() == null) {
                    GAutoLevel autoLevel;
                    if(session != null) {
                        autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                    } else {
                        autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                    }
                    aql = (autoLevel == null ? null : autoLevel.getAql());
                } else {
                    aql = dto.getAql();
                }
                break;
            case "1916":
                aql = BigDecimal.ZERO;
                break;
            default:
                aql = dto.getAql() != null ? dto.getAql() : BigDecimal.ZERO;
                break;
        }
        return aql;
    }

    public String getSampleLetter(Session session, String businessUnit, String inspectLevel, BigDecimal lotQty) {
        List<GSampleLetters> letList;
        if(session != null) {
            letList = gSampleLettersDAO.getGSampleLettersList(session, businessUnitService.getBusinessUnitList(businessUnit), inspectLevel);
        } else {
            letList = gSampleLettersDAO.getGSampleLettersList(businessUnitService.getBusinessUnitList(businessUnit), inspectLevel);
        }
        String letter = null;
        GSampleLetters lastLetter = null;
        for(GSampleLetters item : letList) {
            BigDecimal refSize = null;
            if(item.getLotSize() == null) {
                refSize = BigDecimal.ZERO;
            } else {
                refSize = BigDecimal.valueOf(item.getLotSize());
            }
            if(lotQty.compareTo(refSize) <= 0) {
                letter = item.getCodeLetter();
                break;
            }
            lastLetter = item;
        }
        if(StringUtils.isEmpty(letter) && lastLetter != null) {
            letter = lastLetter.getCodeLetter();
        }
        return letter;
    }

    private BigDecimal getRejectQty(Session session, String planCode, String currentLevel, String inspectLevel, BigDecimal aql, String businessUnit, InspectionPlanDTO dto, BigDecimal lotQty) {
        BigDecimal rejectQty = null;
        String letter = null;
        GAqlSample gas;

        switch(planCode) {
            case "%":
            case "F":
            case "AUTO":
                rejectQty = BigDecimal.ZERO;
                break;
            case "Z14":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, currentLevel, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, currentLevel, letter, null);
                }
                rejectQty = (gas != null ? BigDecimal.valueOf(gas.getRejectQty()) : BigDecimal.ZERO);
                break;
            case "1916":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, null, inspectLevel, letter, dto.getMeasurementType());
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, null, inspectLevel, letter, dto.getMeasurementType());
                }
                rejectQty = (gas != null ? BigDecimal.valueOf(gas.getRejectQty()) : BigDecimal.ZERO);
                break;
            default:
                rejectQty = BigDecimal.ZERO;
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, planCode, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, planCode, letter, null);
                }
                rejectQty = (gas != null && gas.getRejectQty() != null ? BigDecimal.valueOf(gas.getRejectQty()) : BigDecimal.ZERO);
                break;
        }
        return rejectQty;
    }

    private BigDecimal getSampleSize(Session session, String planCode, String currentLevel, String inspectLevel, BigDecimal aql, String businessUnit, InspectionPlanDTO dto, BigDecimal lotQty) {
        BigDecimal sampleSize = null;
        BigDecimal pq;
        String letter = null;
        GAqlSample gas;

        switch(planCode) {
            case "%":
                pq = new BigDecimal(dto.getPercentQty());
                //allows lotqty of 100% to be decimal place
                if(pq.equals(BigDecimal.valueOf(100))){
                    sampleSize = lotQty;
                } else {
                    sampleSize = lotQty.multiply(pq).divide(BigDecimal.valueOf(100), 4, RoundingMode.HALF_UP );
                }

                break;
            case "F":
                sampleSize = new BigDecimal(dto.getPercentQty());
                break;
            case "AUTO":
                GAutoLevel autoLevel;
                if(session != null) {
                    autoLevel = gAutoLevelDAO.getAutoLevel(session, currentLevel, businessUnit);
                } else {
                    autoLevel = gAutoLevelDAO.getAutoLevel(currentLevel, businessUnit);
                }
                if (autoLevel != null) {
                    switch (autoLevel.getPlanCode()) {
                        case "%":
                            pq = new BigDecimal(autoLevel.getPercentQty());
                            sampleSize = lotQty.multiply(pq).divide(BigDecimal.valueOf(100), 4, RoundingMode.HALF_UP);
                            break;
                        case "F":
                            sampleSize = new BigDecimal(autoLevel.getPercentQty());
                            break;
                        default:
                            currentLevel = autoLevel.getPlanCode();
                            letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                            if (session != null) {
                                gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, currentLevel, letter, null);
                            } else {
                                gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, currentLevel, letter, null);
                            }
                            sampleSize = (gas != null && !isNull(gas.getSampleSize()) ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                            break;
                    }
                }
                break;
            case "Z14":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, aql, currentLevel, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, aql, currentLevel, letter, null);
                }
                sampleSize = (gas != null && !isNull(gas.getSampleSize()) ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            case "1916":
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSample(session, businessUnit, null, inspectLevel, letter, dto.getMeasurementType());
                } else {
                    gas = gAqlSampleDAO.getGAqlSample(businessUnit, null, inspectLevel, letter, dto.getMeasurementType());
                }
                sampleSize = (gas != null && !isNull(gas.getSampleSize()) ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
            default:
                letter = getSampleLetter(session, businessUnit, inspectLevel, lotQty);
                if(session != null) {
                    gas = gAqlSampleDAO.getGAqlSampleWithBUList(session, businessUnitService.getBusinessUnitList(businessUnit), aql, planCode, letter, null);
                } else {
                    gas = gAqlSampleDAO.getGAqlSampleWithBUList(businessUnitService.getBusinessUnitList(businessUnit), aql, planCode, letter, null);
                }
                sampleSize = (gas != null && !isNull(gas.getSampleSize()) ? BigDecimal.valueOf(gas.getSampleSize()) : BigDecimal.ZERO);
                break;
        }
        if(sampleSize != null && sampleSize.compareTo(lotQty) > 0) {
            sampleSize = lotQty;
        }
        if(sampleSize != null && sampleSize.compareTo(BigDecimal.ZERO) < 0) {
            sampleSize = BigDecimal.ZERO;
        }
        return sampleSize;
    }

    private void altRejDoc(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("RI_RECORD.ARD_NUMBER");
        columns.add("RI_TRANSACT.ARD_NUMBER");
        String key = "QBRIardNumber";
        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    private void critType(StringBuilder sql, QuerySpecificDTO curr) {
        List vals = curr.getValues();
        String temp = vals.get(0).toString();
        switch(temp) {
            case "C":
                sql.append("RI_RESULT.CRIT_TYPE IN ('C','I','P','Q','X')");
                break;
            case "S":
                sql.append("RI_RESULT.CRIT_TYPE IN ('S', 'D')");
                break;
            default:
                logger.error("Unexpected value in critType handling request: " + temp);
                if("AND".equals(curr.getRelation())) {
                    sql.append("(1 = 1)"); // don't cause AND to fail
                } else {
                    sql.append("(1 <> 1)"); // don't cause OR to succeed
                }
                break;
        }
    }

    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();
        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_ALT_REJECT_DOC":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_TRANSACT ")) {
                        String join = "LEFT JOIN RI_TRANSACT ON RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_CRITERIA_TYPE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_RESULT ")) {
                        String join = "LEFT JOIN RI_RESULT ON RI_RESULT.RISN = RI_RECORD.RISN AND RI_RESULT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                case "SHAND_DATE_CODE":
                case "SHAND_HEAT_CODE":
                case "SHAND_LOT_CODE":
                case "SHAND_TRACE_CODE":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_TRANSACT ")) {
                        String join = "LEFT JOIN RI_TRANSACT ON RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_DATE_CODE ")) {
                        String join = "LEFT JOIN RI_DATE_CODE ON RI_DATE_CODE.RISN = RI_RECORD.RISN AND RI_DATE_CODE.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    // specialHandling method From utilService may be used instead of this method
    public void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        List<String> columns;
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch(crit) {
                case "SHAND_ALT_REJECT_DOC":
                    sql.append("(");
                    altRejDoc(sql, curr, qOptions.getLists());
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_CRITERIA_TYPE":
                    sql.append("(");
                    critType(sql, curr);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_DATE_CODE":
                    sql.append("(");
                    columns = new ArrayList<>();
                    columns.add("RI_DATE_CODE.DATE_CODE");
                    columns.add("RI_TRANSACT.DATE_CODE");
                    queryService.textSpecial(columns, sql, curr, qOptions.getLists(), "QBRIdateCode");
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_HEAT_CODE":
                    sql.append("(");
                    columns = new ArrayList<>();
                    columns.add("RI_DATE_CODE.HEAT_CODE");
                    columns.add("RI_TRANSACT.HEAT_CODE");
                    queryService.textSpecial(columns, sql, curr, qOptions.getLists(), "QBRIheatCode");
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_LOT_CODE":
                    sql.append("(");
                    columns = new ArrayList<>();
                    columns.add("RI_DATE_CODE.LOT_CODE");
                    columns.add("RI_TRANSACT.LOT_CODE");
                    queryService.textSpecial(columns, sql, curr, qOptions.getLists(), "QBRIlotCode");
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_TRACE_CODE":
                    sql.append("(");
                    columns = new ArrayList<>();
                    columns.add("RI_DATE_CODE.TRACE_CODE");
                    columns.add("RI_TRANSACT.TRACE_CODE");
                    queryService.textSpecial(columns, sql, curr, qOptions.getLists(), "QBRItraceCode");
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if(specIdx > -1) {
            specialHandlingJoins(qOptions);
        }
    }

    private void addShowTrace(QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();
        SelectDTO dto;

        // add fields to select
        // We'll be inserting starting at the beginning
        int i = 0;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.QTY_SN");
        dto.setSelectAs("QTY_SN");
        dto.setDisplayKey("QUANTITY");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.BEGINNING_SN");
        dto.setSelectAs("BEGINNING_SN");
        dto.setDisplayKey("SERIAL_NUMBER");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.LOT_CODE");
        dto.setSelectAs("LOT_CODE");
        dto.setDisplayKey("LOT_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.HEAT_CODE");
        dto.setSelectAs("HEAT_CODE");
        dto.setDisplayKey("HEAT_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.DATE_CODE");
        dto.setSelectAs("DATE_CODE");
        dto.setDisplayKey("DATE_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.TRACE_CODE");
        dto.setSelectAs("TRACE_CODE");
        dto.setDisplayKey("TRACE_CODE");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.RI_TRANSACT_SN");
        dto.setSelectAs("RI_TRANSACT_SN");
        dto.setDisplayKey("RI_TRANSACT_SN");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.CUSTOM1");
        dto.setSelectAs("CUSTOM1");
        dto.setDisplayKey("CUSTOM1_LABEL");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.CUSTOM2");
        dto.setSelectAs("CUSTOM2");
        dto.setDisplayKey("CUSTOM2_LABEL");
        selects.add(i, dto);

        i++;
        dto = new SelectDTO();
        dto.setDbField("RI_TRANSACT.CUSTOM3");
        dto.setSelectAs("CUSTOM3");
        dto.setDisplayKey("CUSTOM3_LABEL");
        selects.add(i, dto);
    }

    private void addShowTraceJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();

        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RI_TRANSACT ")) {
            String join = "LEFT JOIN RI_TRANSACT ON RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT";
            joins.add(join);
        }
    }

    public RIListResponseDTO queryRiList(QueryRequestDTO req) throws Throwable {
        RIListResponseDTO response = new RIListResponseDTO();
        String skippable = req.getSkippable();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        RiSetup riSetup = riSetupDAO.getSiConfig(userInfo.getBusinessUnit());//BAD

        List<String> buList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        // handle showTrace
        if(req.getShowTrace() != null && req.getShowTrace()) {
            addShowTrace(qOptions);
            addShowTraceJoins(qOptions);
        }

        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }

        String cond = projectAccess.createProjectSQL("RI_RECORD.WDS_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        // handle checkbox options
        StringBuilder insp = new StringBuilder(128);
        StringBuilder inspSrc = new StringBuilder(128);
        if(Boolean.TRUE.equals(req.getWaitingInspection()) || Boolean.TRUE.equals(req.getStartedInspection()) || Boolean.TRUE.equals(req.getCompletedInspection())) {
            List<String> inspList = new ArrayList<>();
            if(Boolean.TRUE.equals(req.getWaitingInspection())) {
                inspList.add("'W'");
            }
            if(Boolean.TRUE.equals(req.getStartedInspection())) {
                inspList.add("'S'");
            }
            if(Boolean.TRUE.equals(req.getCompletedInspection())) {
                inspList.add("'C'");
            }

            insp.append("(RI_RECORD.INSP_ORIGIN = 'R' AND RI_RECORD.INSP_STATUS ");
            if(inspList.size() > 1) {
                insp.append("IN (");
                boolean first = true;
                for(String item : inspList) {
                    if(!first) {
                        insp.append(", ");
                    }
                    insp.append(item);
                    first = false;
                }
                insp.append(")");
            } else {
                insp.append("= ");
                insp.append(inspList.get(0));
            }
            insp.append(")");
        }
        if(Boolean.TRUE.equals(req.getWaitingSourceInspection()) || Boolean.TRUE.equals(req.getStartedSourceInspection()) || Boolean.TRUE.equals(req.getCompletedSourceInspection()) ) {
            List<String> inspList = new ArrayList<>();
            if(Boolean.TRUE.equals(req.getWaitingSourceInspection())) {
                inspList.add("'W'");
            }
            if(Boolean.TRUE.equals(req.getStartedSourceInspection())) {
                inspList.add("'S'");
            }
            if(Boolean.TRUE.equals(req.getCompletedSourceInspection())) {
                inspList.add("'C'");
            }

            inspSrc.append("(RI_RECORD.INSP_ORIGIN = 'S' AND RI_RECORD.INSP_STATUS ");
            if(inspList.size() > 1) {
                inspSrc.append("IN (");
                boolean first = true;
                for(String item : inspList) {
                    if(!first) {
                        inspSrc.append(", ");
                    }
                    inspSrc.append(item);
                    first = false;
                }
                inspSrc.append(")");
            } else {
                inspSrc.append("= ");
                inspSrc.append(inspList.get(0));
            }
            inspSrc.append(")");
        }
        if(insp.length() > 0 || inspSrc.length() > 0) {
            StringBuilder sb = new StringBuilder(256);
            sb.append(" AND ");
            if(insp.length() > 0 && inspSrc.length() > 0) {
                sb.append("( ");
                sb.append(insp);
                sb.append(" OR ");
                sb.append(inspSrc);
                sb.append(" )");
            } else if(insp.length() > 0) {
                sb.append(insp);
            } else {
                sb.append(inspSrc);
            }
            qOptions.getCriteria().add(sb.toString());
        }

        if(!req.isAllowViewRecordsInpectedByOthers()) {
            StringBuilder sb =  new StringBuilder(256);
            sb.append(" AND ");
            sb.append("( RI_RECORD.INSP_STATUS = 'W' OR RI_RECORD.INSP_BY = '");
            sb.append(userInfo.getLoginId());
            sb.append("' )");

            qOptions.getCriteria().add(sb.toString());
        }

        List<ReceivingInspectionRecordDTO> tlist = receivingDAO.queryRiList(buList, userInfo.getRestrictCustomer(), qOptions, riSetup.getDfltKeyRelVal(), riSetup.getSubstPartRev(), req.getrStatus(), maxplus);
        if (!tlist.isEmpty() && max > 0 && tlist.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        // clear duplicates
        List<ReceivingInspectionRecordDTO> deDupList = new LinkedList<>();
        Map<Pair<Long, Long>, Integer> pkSnSet = new HashMap<>();
        int idx = 0;
        for(ReceivingInspectionRecordDTO item : tlist) {
            Long riTransactSn = 0L;
            if (item.getAdditionalFields().size() >= 7 && "RI_TRANSACT_SN".equals(item.getAdditionalFields().get(6).getName()) && item.getAdditionalFields().get(6).getCustomValue() != null) {
                riTransactSn = Long.parseLong(item.getAdditionalFields().get(6).getCustomValue().toString());
            }
            Pair<Long, Long> riTransactSnSet = new Pair<>(item.getRiRecordPk(), riTransactSn);
            if (!pkSnSet.containsKey(riTransactSnSet) ) {
                pkSnSet.put(riTransactSnSet, idx++);
                deDupList.add(item);
            }
        }

        List<ExportItemDTO<ReceivingInspectionRecordDTO>> explist = new ArrayList<>();

        for(ReceivingInspectionRecordDTO rec : deDupList) {
            if(skippable != null && !skippable.equals(rec.getSkippable())) {
                continue;
            }
            explist.add(new ExportItemDTO<>(rec.getPartNumber(), rec.getProprietary(), rec.getCountryCode(), rec));
        }

        List<ReceivingInspectionRecordDTO> resultList = exportLicenseSvc.filterExportUnrestricted(explist);

        while (max > 0 && resultList.size() > max) {
            resultList.remove(max);
        }
        response.setRiRecords(resultList);

        return response;
    }

    public RIIdentificationRecordDTO getRiIdentificationRecord(RIIdentificationRequestDTO req) {
        RIIdentificationRecordDTO response = new RIIdentificationRecordDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getRisn(), null);

        RiAuxIdentInfoDTO aux = receivingDAO.getRiRecordAuxInfo(buList, req.getRisn());

        List<SrReceiver> deliveryDateDetail = srReceiverDAO.getSrReceiverList(riRecord.getReceiverNum(), buList);

        List<RiTransactDTO> tlist = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getLotNumber(), buList);
        if("F".equals(riRecord.getIsSerialized())) {
            List<LinkedNcDTO> linkedNcRecords = nonconformanceDAO.getLinkedNcRecords(req.getBusinessUnit(), "RI", riRecord.getRisn());
            response.setLinkedNcRecords(linkedNcRecords);
        }
        response.setRiRecord(riRecord);

        response.setContractHeader(aux.getContractHeader());
        response.setContractLineItem(aux.getContractLineItem());
        response.setPartDesc(aux.getPartDesc());
        response.setPartCriticalityDesc(aux.getPartCriticalityDesc());
        response.setPartIsOnHold(aux.getPartIsOnHold());
        response.setPriorityRating(aux.getPriorityRating());
        response.setVname(aux.getVname());
        response.setTraceBySerialNumber(aux.getTraceBySerialNumber());
        response.setDeliveryDateDetail(deliveryDateDetail);
        response.setTransactList(tlist);
        response.setModelNumber(aux.getModelNumber());
        response.setTraceByInventoryItemNumber(aux.getTraceByInventoryItemNumber());
        response.setProjectDesc(aux.getProjectDesc());
        if (!isNull(riRecord.getDateRec()) && !isNull(riRecord.getPartNumber())) {
            GItemMaster gItemMaster = itemDAO.getGItemMaster(riRecord.getPartNumber(), riRecord.getBusinessUnit());
            response.setCalculatedShelfLifeExpirationDate(calculateShelfLifeExpirationDate(riRecord.getDateRec(), gItemMaster));
        }
        return response;
    }

    private void addInspectionPlanDTOList(List<InspectionPlanDTO> main, List<InspectionPlanDTO> toMerge) {
        for(InspectionPlanDTO newDto : toMerge) {
            if(main.contains(newDto)) {
                continue;
            }
            if(newDto.getCritCodeOrder() == null) {
                main.add(newDto);
                continue;
            }
            Long newOrder = newDto.getCritCodeOrder();
            boolean added = false;
            for(int i = 0; i < main.size(); i++) {
                Long curOrder = main.get(i).getCritCodeOrder();
                if(curOrder == null) {
                    main.add(i, newDto);
                    added = true;
                    break;
                } else if(newOrder < curOrder) {
                    main.add(i, newDto);
                    added = true;
                    break;
                }
            }
            if(!added) {
                main.add(newDto);
            }
        }
    }

    private List<RiResult> getFaiIncompleteResultList(Session session, List<String> buList, RiSetup riSetup, RiRecord riRecord) throws Exception {
        RiFaiRequestDTO req = new RiFaiRequestDTO();
        req.setBusinessUnit(riRecord.getBusinessUnit());
        req.setPartNumber(riRecord.getPartNumber());
        req.setPartRevision("F".equals(riSetup.getIgnorePartRev()) ? riRecord.getPartRevision() : null);
        req.setVNumber(riRecord.getSupplier());
        req.setSiteCode(riRecord.getSiteCode());
        req.setManufacturer(riRecord.getManufacturer());
        req.setIncludeMbu(false);
        List<RiFirstArticle> riFaiList = riFirstArticleDAO.getRiFaiQueryResult(session, req, riSetup, buList, true);
        if (riFaiList.isEmpty()) {
            return new ArrayList<>();
        }
        return receivingDAO.getFaiIncompleteResultList(session, riRecord.getBusinessUnit(), riFaiList.get(0).getRisn());
    }

    private List<InspectionPlanDTO> getCriteriaList(Session session, List<String> buList, RiSetup riSetup, RiRecord riRecord, boolean faiIncomplete, boolean isFromInterface) throws Exception {
        if (faiIncomplete) {
            return getFaiIncompleteCriteriaList(session, buList, riSetup, riRecord);
        }
        // sort out order of criteria from setup
        Map<String, Long> orderMap = new HashMap<>();
        int index = 6; // UI only allows 1 - 5, if found null then put it last
        orderMap.put("specOrd", riSetup.getSpecGrpOrd() == null ? index++ : riSetup.getSpecGrpOrd());
        orderMap.put("commOrd", riSetup.getCommGrpOrd() == null ? index++ : riSetup.getCommGrpOrd());
        orderMap.put("clauseOrd", riSetup.getClauseGrpOrd() == null ? index++ : riSetup.getClauseGrpOrd());
        orderMap.put("pgrpOrd", riSetup.getPgrpGrpOrd() == null ? index++ : riSetup.getPgrpGrpOrd());

        Map<String, Long> sorted = orderMap
                .entrySet()
                .stream()
                .sorted(comparingByValue())
                .collect(
                        toMap(e -> e.getKey(), e -> e.getValue(), (e1, e2) -> e2,
                                LinkedHashMap::new));

        String[] certs = receivingDAO.getRiRecordCertInfo(session, buList, riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getPartNumber(), riRecord.getMfgPartNumber(), riRecord.getHostOrganization());

        List<InspectionPlanDTO> res = new ArrayList<>();

        InspectionPlanRequestDTO critReq = new InspectionPlanRequestDTO();
        critReq.setPartNumber(riRecord.getPartNumber());
        critReq.setPartRev(riRecord.getPartRevision());
        critReq.setSupplier(riRecord.getSupplier());
        critReq.setSiteCode(riRecord.getSiteCode());
        critReq.setPoNumber(riRecord.getPoNumber());
        critReq.setPoLine(riRecord.getLineNumber());
        critReq.setManufacturer(riRecord.getManufacturer());
        if(!isFromInterface) {
            if(!isNull(userInfo.getRestrictCustomer())) {
                critReq.setCustomer(userInfo.getRestrictCustomer());
            } else {
                critReq.setCustomer(riRecord.getCustomerNumber());
            }
        }
        critReq.setPartGroup(riRecord.getPartGroup());
        critReq.setCommodity(riRecord.getCommRefNum());
        critReq.setWarehouse(riRecord.getWarehouse());
        String iiType = riRecord.getIitype();
        if("S".equals(riRecord.getInspOrigin())) {
            iiType = "O";
        }
        if(StringUtils.isEmpty(iiType)) {
            iiType = "L";
        }
        switch(iiType) {
            case "F":
                critReq.setFirstarticle("T");
                break;
            case "L":
                critReq.setLotByLot("T");
                break;
            case "P":
                critReq.setPeriodicInsp("T");
                break;
            case "E":
                critReq.setEngineering("T");
                break;
            case "O":
                critReq.setSourceInsp("T");
                break;
            default:
                break;
        }
        if(!"S".equals(riRecord.getInspOrigin()) || "F".equals(riSetup.getIgnoreCritCert())) {
            // handle cert
            String useSorPorB = riSetup.getUseSupOrPnCert();
            String vendCert = certs[0];
            String partCert = certs[1];
//            When checked (T)rue criteria applies to both Certified and non Certified Part Numbers or Suppliers as identified in Supplier Master.
//            When unchecked (F)alse, criteria does not apply to Certified Part Numbers or Suppliers as identified in Supplier Master.
            if("S".equals(useSorPorB)) {
                if("T".equals(vendCert)) {
                    critReq.setAppliesToCertify("T");
                } else {
                    critReq.setAppliesToCertify("F");
                }
            } else if("P".equals(useSorPorB)) {
                if("T".equals(partCert)) {
                    critReq.setAppliesToCertify("T");
                } else {
                    critReq.setAppliesToCertify("F");
                }
            } else {
                if("T".equals(partCert) || "T".equals(vendCert)) {
                    critReq.setAppliesToCertify("T");
                } else {
                    critReq.setAppliesToCertify("F");
                }
            }
        }

        Long groupOrd;
        for(String key : sorted.keySet()) {
            switch(key) {
                case "specOrd":
                    groupOrd = sorted.get(key);
                    List<InspectionPlanDTO> t1 = purchasingDetailDAO.getInspectionPlanForSpecificCriteria(session, buList, riSetup.getIgnorePartRev(), riSetup.getReqCritApproval(), critReq, isFromInterface ? "" : userInfo.getRestrictCustomer());
                    for(InspectionPlanDTO item : t1) {
                        item.setCritGroupOrder(groupOrd);
                        res.add(item);
                    }
                    break;
                case "clauseOrd":
                    groupOrd = sorted.get(key);
                    Set<String> clauses = new HashSet<>();
                    List<String> poClauses = null;
                    if(!isNullorEmpty(riRecord.getPoNumber()) && riRecord.getLineNumber() != null) {
                        poClauses = purchasingDetailDAO.getClauseCodesWithHeader(session, buList, riRecord.getPoNumber(), riRecord.getLineNumber(), riRecord.getReleaseNum());
                    }
                    if(poClauses != null) {
                        clauses.addAll(poClauses);
                    }
                    if(!isNullorEmpty(riRecord.getPartGroup())) {
                        List<String> pgrpClauses = purchasingDetailDAO.getPgrpClauseCodes(session, buList, riRecord.getPartGroup());
                        if(pgrpClauses != null) {
                            clauses.addAll(pgrpClauses);
                        }
                    }
                    List<InspectionPlanDTO> t2 = new LinkedList<>();
                    for(String clause : clauses) {
                        List<InspectionPlanDTO> temp = purchasingDetailDAO.getInspectionPlanForClauseToCommonCriteria(session, buList, riSetup.getReqCritApproval(), critReq, clause);
                        addInspectionPlanDTOList(t2, temp);
                    }
                    for(InspectionPlanDTO item : t2) {
                        item.setCritGroupOrder(groupOrd);
                        res.add(item);
                    }
                    break;
                case "pgrpOrd":
                    if(isNullorEmpty(critReq.getPartGroup())) {
                        break;
                    }
                    groupOrd = sorted.get(key);
                    List<InspectionPlanDTO> t3 = purchasingDetailDAO.getInspectionPlanForPartGroupToCommonCriteria(session, buList, riSetup.getReqCritApproval(), critReq);
                    for(InspectionPlanDTO item : t3) {
                        item.setCritGroupOrder(groupOrd);
                        res.add(item);
                    }
                    break;
                case "commOrd":
                    if(isNullorEmpty(critReq.getCommodity())) {
                        break;
                    }
                    groupOrd = sorted.get(key);
                    List<InspectionPlanDTO> t4 = purchasingDetailDAO.getInspectionPlanForCommodityToCommonCriteria(session, buList, riSetup.getReqCritApproval(), critReq);
                    for(InspectionPlanDTO item : t4) {
                        item.setCritGroupOrder(groupOrd);
                        res.add(item);
                    }
                    break;
                default:
                    logger.error("Should never have an unrecognized key");
                    break;
            }
        }

        List<InspectionPlanDTO> filteredRes = new ArrayList<>();
        for (InspectionPlanDTO item : res) {
            boolean found = false;
            for (InspectionPlanDTO item1 : filteredRes) {
                if (!isNull(item.getCritCode()) && !isNull(item1.getCritCode()) && item.getCritCode().equals(item1.getCritCode())) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                filteredRes.add(item);
            }
        }

        return filteredRes;
    }

    private List<InspectionPlanDTO> getFaiIncompleteCriteriaList(Session session, List<String> buList, RiSetup riSetup, RiRecord riRecord) throws Exception {
        List<InspectionPlanDTO> response = new ArrayList<>();
        List<RiResult> faiIncompleteResultList = getFaiIncompleteResultList(session, buList, riSetup, riRecord);
        for (RiResult riResult: faiIncompleteResultList) {
            InspectionPlanDTO inspectionPlanDTO = new InspectionPlanDTO();
            if ("D".equals(riResult.getCritType()) || "S".equals(riResult.getCritType())) {
                RiCriteria riCriteria = inspectionDAO.getRiCriteria(session, riResult.getCritSn(),
                        riResult.getCritRev(), riResult.getOriginatingBusinessUnit());
                copyProperties(riCriteria, inspectionPlanDTO);
            } else if (!"X".equals(riResult.getCritType())) {
                RiCommCritIntfc riCommCrit = inspectionDAO.getRiCommCriteria(session, riResult.getCritCode(),
                        riResult.getCritRev(), riResult.getOriginatingBusinessUnit(), true);
                copyProperties(riCommCrit, inspectionPlanDTO);
            }
            copyProperties(riResult, inspectionPlanDTO);
            inspectionPlanDTO.setIntCritType("U");
            response.add(inspectionPlanDTO);
        }
        return response;
    }

    private void setMasterKeyDefault(RiSetup riSetup, MasterKeySelectIF dto) {
        dto.setPartNumber(riSetup.getDfltKeyRelVal());
        dto.setPartRevision(riSetup.getSubstPartRev() != null ? riSetup.getSubstPartRev() :"");
        dto.setSupplier(riSetup.getDfltKeyRelVal());
        dto.setSiteCode(riSetup.getDfltKeyRelVal());
        dto.setManufacturer(riSetup.getDfltKeyRelVal());
        dto.setPartFamily(riSetup.getDfltKeyRelVal());
    }

    public MemoResponseDTO getMemoText ( InspectionMemoRequestDTO inspectionMemoRequestDTO ) {
        RiCriteria riCriteria = null;
        RiCommCrit riCommCrit = null;
        MemoResponseDTO memoResponseDTO = null;

        if ( "X".equals( inspectionMemoRequestDTO.getCritType() ) ) {
            memoResponseDTO = memoService.getMemoText( inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), false );
        } else {
            boolean useHistory = false;
//            if ( "T".equalsIgnoreCase( inspectionMemoRequestDTO.getReqCritApproval() ) && ( !"D".equalsIgnoreCase( inspectionMemoRequestDTO.getCritType() ) ) ) {
//                if ( "S".equals( inspectionMemoRequestDTO.getCritType() ) ) {
//                    riCriteria = receivingDAO.getRiCriteriaRecord( inspectionMemoRequestDTO.getCritSN(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit() );
//                    if(riCriteria != null && riCriteria.getRStatus().equals("A")) {
//                        useHistory = false;
//                    } else if (riCriteria != null && !riCriteria.getRStatus().equals("A")) {
//                        useHistory = true;
//                    }
//                }
//            } else {
                if ( "S".equals( inspectionMemoRequestDTO.getCritType() ) || "D".equals( inspectionMemoRequestDTO.getCritType() ) ) {
                    riCriteria = receivingDAO.getRiCriteriaRecord( inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getCritSN(), inspectionMemoRequestDTO.getBusinessUnit() );
                } else {
                    riCommCrit = receivingDAO.getRiCriteriaRecord( inspectionMemoRequestDTO.getCritCode(), inspectionMemoRequestDTO.getCritRev(), inspectionMemoRequestDTO.getBusinessUnit() );
                }
                if ( riCriteria == null && riCommCrit == null ) {
                    useHistory = true;
                } else {
                    if(riCriteria != null && riCriteria.getRStatus().equals("A")) {
                        useHistory = false;
                        inspectionMemoRequestDTO.getMemoRequestDTO().setMtsn(riCriteria.getInstMtsn());
                    } else if (riCriteria != null && !riCriteria.getRStatus().equals("A")) {
                        useHistory = true;
                    } else {
                        useHistory = false;
                        inspectionMemoRequestDTO.getMemoRequestDTO().setMtsn(riCommCrit.getInstMtsn());
                    }
                }
//            }
            memoResponseDTO = memoService.getMemoText( inspectionMemoRequestDTO.getMemoRequestDTO(), inspectionMemoRequestDTO.getBusinessUnit(), useHistory );
        }
        return memoResponseDTO;
    }

    private void setMasterKeyRequest(RiRecord riRecord, String keyRel, String ignorePartRev, String busUnit, String useSiteCode, MasterKeySelectIF dto) {
        dto.setBusinessUnit(busUnit);

        switch(keyRel) {
            case "S":
                dto.setPartNumber(riRecord.getPartNumber());
                if(!"T".equals(ignorePartRev)) {
                    dto.setPartRevision(riRecord.getPartRevision());
                }
                dto.setSupplier(riRecord.getSupplier());
                if("T".equals(useSiteCode)) {
                    dto.setSiteCode(riRecord.getSiteCode());
                }
                break;
            case "M":
                dto.setPartNumber(riRecord.getPartNumber());
                if(!"T".equals(ignorePartRev)) {
                    dto.setPartRevision(riRecord.getPartRevision());
                }
                dto.setManufacturer(riRecord.getManufacturer());
                break;
            case "B":
                dto.setPartNumber(riRecord.getPartNumber());
                if(!"T".equals(ignorePartRev)) {
                    dto.setPartRevision(riRecord.getPartRevision());
                }
                dto.setSupplier(riRecord.getSupplier());
                if("T".equals(useSiteCode)) {
                    dto.setSiteCode(riRecord.getSiteCode());
                }
                dto.setManufacturer(riRecord.getManufacturer());
                break;
            case "O":
                dto.setManufacturer(riRecord.getManufacturer());
                break;
            case "F":
                dto.setPartFamily(riRecord.getPartFamily());
                dto.setSupplier(riRecord.getSupplier());
                if("T".equals(useSiteCode)) {
                    dto.setSiteCode(riRecord.getSiteCode());
                }
                break;
            default:
                break;
        }
    }

    @Transactional
    public SuccessDTO saveRiMaster(RiMasterSaveRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        Session session = sessionFactory.getCurrentSession();

        RiMaster mstr = riMasterDAO.saveRiMaster(session, req.getRiMaster(), userInfo.getLoginId());

        if(mstr != null) {
            response.setSuccess(true);
        }
        return response;
    }

    @Transactional
    public RiMasterResponseDTO getRiMaster(RiMasterRequestDTO req) throws Exception {

        RiMasterResponseDTO response = new RiMasterResponseDTO();

        Long risn = req.getRisn();
        String businessUnit = req.getBusinessUnit();
        String use = req.getUse();

        Session session = sessionFactory.getCurrentSession();

        RiRecord riRecord = receivingDAO.getRiRecord(session, businessUnit, risn, null);
        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);

        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        GItemMaster itemMaster = itemDAO.getItemMaster(
                riRecord.getPartNumber(),
                businessUnitService.getBusinessUnitList(gBusinessUnit.getBusinessUnit()),
                session);

        RiRecord newRiRecord = new RiRecord();
        copyProperties(riRecord, newRiRecord);

        if("T".equals(riSetup.getUseItemMasterPartGroup()) && itemMaster != null) {
            newRiRecord.setPartGroup(itemMaster.getPartGroup());
        }

        if("T".equals(riSetup.getUseItemMasterCommRefNum()) && itemMaster != null) {
            newRiRecord.setCommRefNum(itemMaster.getCommRefNum());
        }

        if("T".equals(riSetup.getUseItemMasterPartFamily()) && itemMaster != null) {
            newRiRecord.setPartFamily(itemMaster.getPartFamily());
        }

        String busUnit;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            busUnit = gBusinessUnit.getParentBu();
        } else {
            busUnit = gBusinessUnit.getBusinessUnit();
        }

        RiMaster riMaster = getRiMaster(session, newRiRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), use);
        if(riMaster != null) {
            applySkipLotTemplateUpdatesIntoRiMaster(session, riMaster, newRiRecord.getPartGroup(), businessUnit, false);
            response.setRiMaster(riMaster);
            return response;
        }

        // does not exist
        if("S".equals(use)) {

            // get template.
            RiSkipLotTmpl template = null;
            if(newRiRecord.getPartGroup() != null) {
                    template = riSkipLotTmplDAO.getRiSkipLotTmpl(session, businessUnit, newRiRecord.getPartGroup());
            }

            String keyRel = null;
            switch(use) {
                case "A":
                    keyRel = riSetup.getAutoSampKeyRel();
                    break;
                case "F":
                    keyRel = riSetup.getFirstRcptKeyRel();
                    break;
                case "S":
                    keyRel = riSetup.getSkipLotKeyRel();
                    break;
                default:
                    break;
            }

            RIMasterRequestDTO rimastRequest = new RIMasterRequestDTO();
            setMasterKeyDefault(riSetup, rimastRequest);
            setMasterKeyRequest(newRiRecord, keyRel, riSetup.getIgnorePartRev(), busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), rimastRequest);

            riMaster = new RiMaster();
            riMaster.setAllowSkipLotTmpl("T");
            riMaster.setForceFOnNextR("F");
            riMaster.setRStatus("A");
            riMaster.setPartNumber(rimastRequest.getPartNumber());
            riMaster.setBusinessUnit(rimastRequest.getBusinessUnit());
            riMaster.setPartRevision(!isNull(rimastRequest.getPartRevision()) ? rimastRequest.getPartRevision() : riSetup.getSubstPartRev());
            riMaster.setPartFamily(!isNull(rimastRequest.getPartFamily()) ? rimastRequest.getPartFamily() : "N/A");
            riMaster.setManufacturer(!isNull(rimastRequest.getManufacturer()) ? rimastRequest.getManufacturer() : "N/A");
            riMaster.setSupplier(!isNull(rimastRequest.getSupplier()) ? rimastRequest.getSupplier() : "N/A");
            riMaster.setSiteCode(!isNull(rimastRequest.getSiteCode()) ? rimastRequest.getSiteCode() : userInfo.getDefaultSiteCode());
            riMaster.setUseAsSkipLot("T");
            riMaster.setUseAsFirstRcpt("F");

            if(template!=null) {
            riMaster.setSkipFrequency(template.getSkipFrequency());
            riMaster.setOverrideDays(template.getOverrideDays());
            riMaster.setQualLotsReq(template.getQualLotsReq());
            }
            riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId());

            response.setRiMaster(riMaster);
        }

        return response;
    }

    @Transactional
    public RiMaster getRiMaster(RiRecord riRecord, RiSetup riSetup, String busUnit, String activateBySiteCode, String use) {
        Session session = sessionFactory.getCurrentSession();
        return getRiMaster(session, riRecord, riSetup, busUnit, activateBySiteCode, use);
    }

    public RiMaster getRiMaster(Session session, RiRecord riRecord, RiSetup riSetup, String busUnit, String activateBySiteCode, String use) {
        String keyRel = null;
        switch(use) {
            case "A":
                keyRel = riSetup.getAutoSampKeyRel();
                break;
            case "F":
                keyRel = riSetup.getFirstRcptKeyRel();
                break;
            case "S":
                keyRel = riSetup.getSkipLotKeyRel();
                break;
            default:
                break;
        }

        RIMasterRequestDTO rimastRequest = new RIMasterRequestDTO();
        setMasterKeyDefault(riSetup, rimastRequest);
        setMasterKeyRequest(riRecord, keyRel, riSetup.getIgnorePartRev(), busUnit, activateBySiteCode, rimastRequest);

        RiMaster riMaster = riMasterDAO.getRiMaster(session, rimastRequest);

        return riMaster;
    }

    private void applySkipLotTemplateUpdatesIntoRiMaster(Session session, RiMaster riMaster, String partGroup, String businessUnit, boolean isFromInterface) throws Exception {
        if(!isNullorEmpty(partGroup) && "T".equals(riMaster.getAllowSkipLotTmpl())) {
            RiSkipLotTmpl template = null;
            if(session == null) {
                template = riSkipLotTmplDAO.getRiSkipLotTmpl(businessUnit, partGroup);
            } else {
                template = riSkipLotTmplDAO.getRiSkipLotTmpl(session, businessUnit, partGroup);
            }
            //If template available then check for any change
            if(template != null) {
                if(((template.getQualLotsReq() == null || template.getQualLotsReq().equals(0)) && (riMaster.getQualLotsReq() == null || riMaster.getQualLotsReq().equals(0))) &&
                        ((template.getOverrideDays() == null || template.getOverrideDays().equals(0)) && (riMaster.getOverrideDays() == null || riMaster.getOverrideDays().equals(0))) &&
                        ((template.getSkipFrequency() == null || template.getSkipFrequency().equals(0)) && (riMaster.getSkipFrequency() == null || riMaster.getSkipFrequency().equals(0)))
                ) {
                    //Don't do anything
                    //Handling a case here when template has null and RI Master has 0 or vice-versa (do not consider it as an update)
                } else if(!Objects.equals(template.getQualLotsReq(), riMaster.getQualLotsReq()) || !Objects.equals(template.getSkipFrequency(), riMaster.getSkipFrequency()) || !Objects.equals(template.getOverrideDays(), riMaster.getOverrideDays())) {
                    //If template is changed than apply updates from Skiplot templates to RI Master relation
                    riMaster.setSkipFrequency(template.getSkipFrequency());
                    riMaster.setOverrideDays(template.getOverrideDays());
                    riMaster.setQualLotsReq(template.getQualLotsReq());
                    if(session == null) {
                        riMasterDAO.saveRiMaster(riMaster, isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                    } else {
                        riMasterDAO.saveRiMaster(session, riMaster, isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                    }
                }
            }
        }
    }

    private String getVendorMrpErrorMessage(RiSetup riSetup) {
        StringBuilder sb = new StringBuilder(121);
        if(riSetup.getDfltContact1() != null && riSetup.getDfltContact1().length() > 0) {
            sb.append(riSetup.getDfltContact1());
        }
        if(riSetup.getDfltContact2() != null && riSetup.getDfltContact2().length() > 0) {
            sb.append((sb.length() > 0 ? " " : ""));
            sb.append(riSetup.getDfltContact2());
        }
        return sb.toString();
    }

    private String validateByPartTrace(List<RiTransact> tList, GItemMaster part, BigDecimal receiverQty) {
        return validateByPartTrace(tList, part, receiverQty, false, false, false);
    }

    private boolean shouldExistTraceableElement(boolean sourceInspRec, String statusInPartNumber, boolean statusInSourceInspFlag) {
        return (sourceInspRec && statusInSourceInspFlag) || (!sourceInspRec && "T".equals(statusInPartNumber));
    }

    private String validateByPartTrace(List<RiTransact> tList, GItemMaster part, BigDecimal receiverQty, boolean sourceInspRec, boolean traceBySerial, boolean traceability) {
        StringBuilder fkey = new StringBuilder(256);
        boolean found = true;
        tList = !isNull(tList) ? tList : new ArrayList<>();
        if(part != null) {
            BigDecimal recordedQty = BigDecimal.ZERO;
            if(!tList.isEmpty()) {
                for(RiTransact rt : tList) {
                    if(rt.getQtySn() != null) {
                        recordedQty = recordedQty.add(rt.getQtySn());
                    }
                }
            }

            if (!isValidationTurnedOffForSi(traceBySerial, sourceInspRec) && shouldExistTraceableElement(sourceInspRec, part.getTraceBySerialNumber(), traceBySerial)) {
                found = true;
                for(RiTransact rt : tList) {
                    if(StringUtils.isEmpty(rt.getBeginningSn())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("SERIAL_NUMBER");
                }
            }

            if(!isValidationTurnedOffForSi(traceability, sourceInspRec) && "T".equals(part.getTraceByLotCode())) {
                found = true;
                for(RiTransact rt : tList) {
                    if(StringUtils.isEmpty(rt.getLotCode())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("LOT_CODE");
                }
            }

            if(!isValidationTurnedOffForSi(traceability, sourceInspRec) && "T".equals(part.getTraceByDateCode())) {
                found = true;
                for(RiTransact rt : tList) {
                    if(StringUtils.isEmpty(rt.getDateCode())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("DATE_CODE");
                }
            }

            if(!isValidationTurnedOffForSi(traceability, sourceInspRec) && "T".equals(part.getTraceByHeatCode())) {
                found = true;
                for(RiTransact rt : tList) {
                    if(StringUtils.isEmpty(rt.getHeatCode())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("HEAT_CODE");
                }
            }

            sourceInspectionTraceabilityValidate(traceability, sourceInspRec, part, tList, fkey);

            if("T".equals(part.getTraceByShelfLife())) {
                found = true;
                for(RiTransact rt : tList) {
                    if(isNull(rt.getShelfLifeExpire())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("SHELF_LIFE_EXPIRATION");
                }
            }
            GItemMasterExt partExt = itemDAO.getItemMasterExt(part.getPartNumber(), part.getBusinessUnit());
            if(!isNull(partExt) && "T".equals(partExt.getTraceByInventoryItemNumber())) {
                found = true;
                for(RiTransact rt : tList) {
                    if(isNull(rt.getInventoryItemNumber())) {
                        found = false;
                        break;
                    }
                }
                if(tList == null || tList.isEmpty()) {
                    found = false;
                } else if(recordedQty.compareTo(receiverQty) < 0){
                    found = false;
                }
                if(!found) {
                    fkey.append((fkey.length() > 0 ? ", " : "")).append("INVENTORY_ITEM_NUMBER");
                }
            }
        }
        return fkey.toString();
    }

    private void sourceInspectionTraceabilityValidate(boolean isTraceable, boolean isSourceInsp, GItemMaster part, List<RiTransact> riTransacts, StringBuilder warningMessages) {
        if(skipTraceableValidationForSourceInsp(isTraceable, isSourceInsp, part)) {
            return;
        }
        if(riTransacts == null || riTransacts.size() == 0) {
            populateTraceabilityMissingMsg(warningMessages);
            return;
        }
        for(RiTransact rt : riTransacts) {
            if(StringUtils.isEmpty(rt.getLotCode()) && StringUtils.isEmpty(rt.getDateCode()) && StringUtils.isEmpty(rt.getHeatCode())) {
                populateTraceabilityMissingMsg(warningMessages);
                return;
            }
        }
    }

    private void populateTraceabilityMissingMsg(StringBuilder warningMessages) {
        warningMessages.append((warningMessages.length() > 0 ? ", " : "")).append("HEAT_CODE");
        warningMessages.append(", ").append("DATE_CODE");
        warningMessages.append(", ").append("LOT_CODE");
    }

    private boolean skipTraceableValidationForSourceInsp(boolean isTraceable, boolean isSourceInsp, GItemMaster part) {
        return !isSourceInsp || isValidationTurnedOffForSi(isTraceable, isSourceInsp)
                || "T".equals(part.getTraceByHeatCode()) || "T".equals(part.getTraceByDateCode()) || "T".equals(part.getTraceByLotCode());
    }

    private boolean isValidationTurnedOffForSi(boolean isTraceable, boolean isSourceInsp) {
        return !isTraceable && isSourceInsp;
    }

    @Transactional
    public BaseDTO validateInitialization(RICriteriaRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        RiSetup riSetup = riSetupDAO.getSiConfig(session, req.getBusinessUnit());
        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);
        response.setMessage(validateInitialization(session, riSetup, riRecord, req, itemMaster));
        return response;
    }

    private String validateInitialization(Session session, RiSetup riSetup, RiRecord riRecord, RICriteriaRequestDTO req, GItemMaster itemMaster) throws Exception {
        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        List<String> warningsAccepted = req.getUserAcceptedWarnings();

        String businessUnit = riRecord.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        ValidationType validationType = ValidationType.Off;

        if(!"O".equals(riRecord.getIitype()) || ("O".equals(riRecord.getIitype()) && "T".equals(riSetup.getAppliesToSiSup()))) {
            validationType = ValidationType.fromString(riSetup.getSupplierValidate());
            String supplier = !isNullorEmpty(req.getSupplier()) ? req.getSupplier() : riRecord.getSupplier();
            resultPair = validationService.validateSupplier(session, supplier, businessUnit, validationType);
            addThisFailure(fails, resultPair, validationType, "supplier", warningsAccepted);

            if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                validationType = ValidationType.fromString(riSetup.getSupplierValidate());
                String siteCode = !isNullorEmpty(req.getSiteCode()) ? req.getSiteCode() : riRecord.getSiteCode();
                resultPair = validationService.validateSupplierSite(
                        session, siteCode, businessUnit, validationType, riRecord.getSupplier());
                addThisFailure(fails, resultPair, validationType, "siteCode", warningsAccepted);
            }
        }

        if(!"O".equals(riRecord.getIitype())
                || ("O".equals(riRecord.getIitype()) && "T".equals(riSetup.getAppliesToSiMan()))) {
            validationType = ValidationType.fromString(riSetup.getManufactrValidate());
            String manufacturer =
                    !isNullorEmpty(req.getManufacturer()) ? req.getManufacturer() : riRecord.getManufacturer();
            resultPair = validationService.validateManufacturer(session, manufacturer, buList, validationType);
            addThisFailure(fails, resultPair, validationType, "manufacturer", warningsAccepted);
        }

        if(!"O".equals(riRecord.getIitype())
                || ("O".equals(riRecord.getIitype()) && "T".equals(riSetup.getAppliesToSiLoc()))) {
            validationType = ValidationType.fromString(riSetup.getLocationValidate());
            resultPair = validationService.validateLocation(
                    session, req.getLocation(), businessUnit, validationType,
                    EnumTypes.MODULE_NAME.RI, "F", null);
            addThisFailure(fails, resultPair, validationType, "location", warningsAccepted);
        }

        if(!"O".equals(riRecord.getIitype())
                || ("O".equals(riRecord.getIitype()) && "T".equals(riSetup.getAppliesToSiFac()))) {
            validationType = ValidationType.fromString(riSetup.getFactoryValidate());
            resultPair = validationService.validateFactory(session, req.getFactoryCode(), businessUnit, validationType,
                    EnumTypes.MODULE_NAME.RI);
            addThisFailure(fails, resultPair, validationType, "factoryCode", warningsAccepted);
        }

        if(!"O".equals(riRecord.getIitype())
                || ("O".equals(riRecord.getIitype()) && "T".equals(riSetup.getAppliesToSiProgram()))) {
            validationType = ValidationType.fromString(riSetup.getProgramValidate());
            resultPair = validationService.validateProgram(session, req.getProgramCode(), businessUnit, validationType, "F", null, riSetup.getUseProjectToProgram(), riRecord.getWdsProject());
            addThisFailure(fails, resultPair, validationType, "programCode", warningsAccepted);
        }

        if(!"O".equals(riRecord.getIitype()) || "T".equals(riSetup.getAppliesToSiProj())) {
            validationType = ValidationType.fromString(riSetup.getProjectValidate());
            resultPair = validationService.validateProject(session, req.getWdsProject(), businessUnit, validationType, "F", null);
            addThisFailure(fails, resultPair, validationType, "wdsProject", warningsAccepted);
        }

        if(!"O".equals(riRecord.getIitype()) || "T".equals(riSetup.getAppliesToSiPoNumber())) {
            validationType = ValidationType.fromString(riSetup.getPoNumberValidate());
            String usePoLine = ("O".equals(riRecord.getIitype()) && "F".equals(riSetup.getReqPoLineNumSi())) ? "F" : "T";
            resultPair = validationService.validatePO(
                    session, riRecord.getPoNumber(), riRecord.getLineNumber(), riRecord.getReleaseNum(), businessUnit,
                    usePoLine, validationType, false);
            addThisFailure(fails, resultPair, validationType, "poNumber", warningsAccepted);
        }

        if(req.isValidateRiIdentification()) {
            if(!"O".equals(riRecord.getIitype()) || "T".equals(riSetup.getAppliesToSiContract())) {
                validationType = ValidationType.fromString(riSetup.getContractValidate());
                resultPair = validationService.validateContract(session, req.getContract(), businessUnit, buList, validationType);
                addThisFailure(fails, resultPair, validationType, "contract", warningsAccepted);
            }

            if(!"O".equals(riRecord.getIitype()) || "T".equals(riSetup.getAppliesToSiPartFamily())) {
                validationType = ValidationType.fromString(riSetup.getPartFamilyValidate());
                resultPair = validationService.validatePartFamily(session, req.getPartFamily(), buList, validationType);
                addThisFailure(fails, resultPair, validationType, "partFamily", warningsAccepted);
            }

            if(!"O".equals(riRecord.getIitype())) {
                validationType = ValidationType.fromString(riSetup.getWarehouseValidate());
                resultPair = validationService.validateWarehouse(session, req.getWarehouse(), buList, validationType);
                addThisFailure(fails, resultPair, validationType, "warehouse", warningsAccepted);
            }

            if (isEligibleForValidation(riRecord, riSetup.getAppliesToSiPartCritCode())) {
                validationType = ValidationType.fromString(riSetup.getPartCritCodeValidate());
                resultPair = validationService.validatePartCriticality(req.getPartCriticalityCode(), businessUnit, validationType);
                addThisFailure(fails, resultPair, validationType, "partCriticalityCode", warningsAccepted);
            }

            if (isEligibleForValidation(riRecord, riSetup.getAppliesToSiPartGroup())) {
                validationType = ValidationType.fromString(riSetup.getPartGroupValidate());
                resultPair = validationService.validatePartGroup(req.getPartGroup(), buList, validationType);
                addThisFailure(fails, resultPair, validationType,"partGroup", warningsAccepted);
            }
        }

        if(!"O".equals(riRecord.getIitype())) {
            String temp = riSetup.getCheckPartRev();
            resultPair = null;
            switch(temp) {
                case "N":
                    validationType = ValidationType.Off;
                    break;
                case "M":
                    validationType = ValidationType.Lookup;
                    resultPair = validationService.validatePartRev(
                            session, riRecord.getPartNumber(), req.getPartRevision(), buList, validationType);
                    break;
                case "P":
                    validationType = ValidationType.Validation;
                    resultPair = validationService.validatePartRev(
                            session, riRecord.getPartNumber(), req.getPartRevision(), buList, validationType);
                    break;
                default:
                    validationType = ValidationType.Off;
                    break;
            }
            if(resultPair != null) {
                addThisFailure(fails, resultPair, validationType, "partRevision", warningsAccepted);
            }
        }

        validationType = ValidationType.Validation;
        resultPair = validationService.validatePart(riRecord.getPartNumber(), riRecord.getBusinessUnit(), validationType);
        if(!isNull(resultPair) && !resultPair.isSuccessful) {
            resultPair.setMessage("ENTER_VALID_PART_NUMBER");
            addThisFailure(fails, resultPair, validationType, "partNumber", warningsAccepted);
        }

        Set<String> warnSet = new HashSet<>();
        if(StringUtils.isNotEmpty(riSetup.getSrStatusNotify())) {
            warnSet.add(riSetup.getSrStatusNotify());
        }
        if(StringUtils.isNotEmpty(riSetup.getSrStatusNotify2())) {
            warnSet.add(riSetup.getSrStatusNotify2());
        }
        if(StringUtils.isNotEmpty(riSetup.getSrStatusNotify3())) {
            warnSet.add(riSetup.getSrStatusNotify3());
        }

        Set<String> errSet = new HashSet<>();
        if(StringUtils.isNotEmpty(riSetup.getSrStatusPrevent())) {
            errSet.add(riSetup.getSrStatusPrevent());
        }
        if(StringUtils.isNotEmpty(riSetup.getSrStatusPrevent2())) {
            errSet.add(riSetup.getSrStatusPrevent2());
        }
        if(StringUtils.isNotEmpty(riSetup.getSrStatusPrevent3())) {
            errSet.add(riSetup.getSrStatusPrevent3());
        }

        if((warnSet.size() > 0 || errSet.size() > 0)) {
                FindSupplierRequestDTO supReqDTO = new FindSupplierRequestDTO();
                supReqDTO.setBusinessUnit(riRecord.getBusinessUnit());
                supReqDTO.setSupplier(riRecord.getSupplier());
                supReqDTO.setSiteCode(riRecord.getSiteCode());
                FindSupplierResponseDTO suppResp = lookupService.findSupplierList(supReqDTO);

            if(suppResp != null && suppResp.getgVendorDataList() != null && !suppResp.getgVendorDataList().isEmpty()) {
                String vStatus = suppResp.getgVendorDataList().get(0).getvStatus();

                if(errSet.contains(vStatus)) {
                    resultPair = new ResultAndMessage();
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage(getVendorMrpErrorMessage(riSetup));
                    addThisFailure(fails, resultPair, ValidationType.Validation, "supplier", warningsAccepted);
                } else if(warnSet.contains(vStatus)) {
                    resultPair = new ResultAndMessage();
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage("SUPPLIER_STATUS_WARN");
                    addThisFailure(fails, resultPair, ValidationType.Lookup, vStatus, warningsAccepted);
                }
            }
        }

        // validate trace by if needed
        if(!"O".equals(riRecord.getIitype())
                && !"N".equals(riSetup.getInvokeTraceControl())
                && !isNull(itemMaster)) { //Do not check traceability for Source Inspection

            String fkey = validateByPartTrace(
                    req.getSerialList(),
                    getTraceabilityInformation(req.getBusinessUnit(), riRecord.getWarehouse(), riRecord.getPartNumber(),
                            itemMaster), riRecord.getLotQty(), "S".equals(riRecord.getInspOrigin()),
                                    "T".equals(riRecord.getIsSerialized()), "T".equals(riRecord.getIsLotControlled()));

            if(fkey.length() > 0) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(false);
                if("M".equals(riSetup.getInvokeTraceControl())) {
                    resultPair.setMessage("TRACE_MISSING_WARN");
                    addThisFailure(fails, resultPair, ValidationType.Lookup, fkey.toString(), warningsAccepted);
                } else {
                    resultPair.setMessage("TRACEABLE_REQUIRED");
                    addThisFailure(fails, resultPair, ValidationType.Validation, fkey.toString(), warningsAccepted);
                }
            }
        }

        String tempMessage = "";
        if(fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();

    }

    private List<String> getSerialList(List<RiTransact> inList) {
        List<String> result = new ArrayList<>();

            for (RiTransact item : inList) {
                if (Strings.isBlank(item.getBeginningSn()) || result.contains(item.getBeginningSn())) {
                    continue;
                }
                result.add(item.getBeginningSn());
            }

        return result;
    }

    public RiCommonCritListResponseDTO getRiCommCritList(BusinessUnitOnlyRequestDTO req) {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<RiCommCrit> clist = riCommCritDAO.getRiCommonCriteriaList(null, null, null, null, null, null, null, null, buList, null);

        response.setRiCommCritList(clist);

        return response;
    }

    private void addCriteriaRows(Session session, boolean doSave, ReceiverResult receiverResult, List<RiNumResult> numList,
                                 RiRecord riRecord, RiSetup riSetup, RiMaster riMaster, long ordCnt, InspectionPlanDTO dto,
                                 List<RiTransact> transactList, List<String> buList, boolean fromInitiation, boolean isFromInterface) throws Throwable {
        setReceiverResulProperties(session, doSave, receiverResult, riRecord, riSetup, riMaster, ordCnt, dto, fromInitiation);
        if(doSave) {
            if (!"H".equals(receiverResult.getCritType())) { //Do not save hidden criteria
                riResultDAO.saveReceiverResult(session, receiverResult, riRecord.getInspOrigin(), riRecord.getRisn());
                insertRecordOnDmWhere(riRecord, receiverResult.getCritCode(), receiverResult.getInstAttachmentGrp(), "Inserted Criteria Instructions");
                insertRecordOnDmWhere(riRecord, receiverResult.getCritCode(), receiverResult.getResultAttachmentGrp(), "Result");
            }
            if (("S".equals(receiverResult.getCritType()) || "H".equals(receiverResult.getCritType())) && (!"N".equals(dto.getPeriodType()))) {
                savePeriodicDataInRiCriteria(session, receiverResult, riRecord, buList);
            }
        }

        getNumResults(session, doSave, numList, receiverResult, dto, transactList, riRecord.getRisn(), isFromInterface);
    }

    void setReceiverResulProperties(Session session, boolean doSave, ReceiverResult receiverResult, RiRecord riRecord, RiSetup riSetup,
                                    RiMaster riMaster, long ordCnt, InspectionPlanDTO dto, boolean fromInitiation) throws Throwable {
        copyProperties(dto, receiverResult);
        String businessUnit = riRecord.getBusinessUnit();
        receiverResult.setCritRev(!isNull(dto.getCritRev()) ? dto.getCritRev() : 0L);
        receiverResult.setCritSn(!isNull(dto.getCritSn()) ? dto.getCritSn() : 0L);
        receiverResult.setCritCodeOrder(ordCnt);
        if ("X".equals(receiverResult.getCritType())) {
            return;
        }
        receiverResult.setBusinessUnit(riRecord.getBusinessUnit());
        if (isNullorEmpty(receiverResult.getOriginatingBusinessUnit())) {
            receiverResult.setOriginatingBusinessUnit(dto.getBusinessUnit());
        }
        if(StringUtils.isEmpty(receiverResult.getIntCritType())) {
            receiverResult.setIntCritType("N");
        }
        if(StringUtils.isEmpty(receiverResult.getFaiComplete())) {
            receiverResult.setFaiComplete("F");
        }

        if ( doSave && !"H".equals(receiverResult.getCritType()) ) {
            if (dto.getAttachmentGrp() > 0) {
                // copy of attachment group adding doc rev if appropriate, the "Ri" needs that casing to work with CriteriaBuilder
                long newAttachGrp = attachmentsDAO.instantiateAttachments(session, "Ri", dto.getBusinessUnit(), dto.getAttachmentGrp());
                receiverResult.setInstAttachmentGrp(newAttachGrp);
            } else {
                receiverResult.setInstAttachmentGrp(0L);
            }
            receiverResult.setResultAttachmentGrp(attachmentsService.copyDmTemplates(dto.getAttachmentGrpTemplate(),
                    "RI", "RI", receiverResult.getOriginatingBusinessUnit(), receiverResult.getBusinessUnit()));
        } else {
            receiverResult.setInstAttachmentGrp(dto.getAttachmentGrp());
            receiverResult.setResultAttachmentGrp(0L);
        }
        String planCode = dto.getPlanCode();
        receiverResult.setPlanCode(planCode);
        boolean discontinueSampling = false;

        String currentLevel = this.getCurrentLevel(session, planCode, businessUnit, riMaster, riSetup);

        if(!isNull(riMaster)) {
            RiSampLevel sl = receivingDAO.getRiSampLevel(session, riMaster.getRiMasterPk(), planCode, businessUnit);
            if(sl == null && isValidPlanCode(planCode)){
                sl = getNewCreatedRiSampLevel(riMaster.getRiMasterPk(), riMaster.getBusinessUnit(), planCode, currentLevel);
            }
            discontinueSampling = fromInitiation
                    && sl != null
                    && "T".equals(sl.getDiscontinue())
                    && ("Z14".equals(planCode)
                    || "1916".equals(planCode));
        }

        if(discontinueSampling) {
            currentLevel = "%";
        }

        if(discontinueSampling) {
            dto.setInspectionLevel("%");
        }

        String inspectLevel = this.getInspectionLevel(session, planCode, currentLevel, businessUnit, dto);

        if(discontinueSampling) {
            inspectLevel = "%";
        }

        receiverResult.setInspectionLevel(inspectLevel);
        BigDecimal aql = this.getAql(session, planCode, currentLevel, businessUnit, dto);
        receiverResult.setAql(aql);
        BigDecimal sampleSize = this.getSampleSize(session, planCode, currentLevel, inspectLevel, aql, businessUnit, dto, riRecord.getLotQty());
        receiverResult.setSampleSize(sampleSize);

        if ("1916".equals(planCode)  && "V".equals(dto.getMeasurementType())) {
            GStandardDeviation standardDeviation = this.getStandardDeviation(inspectLevel, businessUnit, riRecord.getLotQty());
            if (standardDeviation != null ) {
                if (dto.getSpecMin() != null || dto.getSpecMax() != null) {
                    receiverResult.setkCriterion(standardDeviation.getKvalue());
                }
                if (dto.getSpecMin() != null && dto.getSpecMax() != null) {
                    receiverResult.setfCriterion(standardDeviation.getFvalue());
                }
            }
        }

        if (!isNullorEmpty(dto.getCharDimensionProperties())) {
            receiverResult.setCharDimensionProperties(dto.getCharDimensionProperties());
        }

        if(discontinueSampling) {
            receiverResult.setPercentQty(100L);
            receiverResult.setSampleSize(riRecord.getLotQty());
        }

        BigDecimal rejectQty = this.getRejectQty(session, planCode, currentLevel, inspectLevel, aql, businessUnit, dto, riRecord.getLotQty());
        receiverResult.setRejectQty(rejectQty);
    }

    void savePeriodicDataInRiCriteria(Session session, ReceiverResult receiverResult, RiRecord riRecord, List<String> buList) {
        RiCriteria riCriteria = riCriteriaDAO.getRiCriteria(receiverResult.getCritSn(), receiverResult.getCritRev(), buList);
        if (riCriteria != null) {
            BigDecimal quantityCount = new BigDecimal(0L);
            LocalDateTime periodDate = null;
            Date currentDBDate = utilDAO.getCurrentUTCDate();
            LocalDateTime currentDate = LocalDateTime.ofInstant(currentDBDate.toInstant(), ZoneId.systemDefault());
            if ("S".equals(riCriteria.getPeriodType())) {
                if ("D".equals(riCriteria.getFrequencyType())) {
                    periodDate = currentDate.plusDays(riCriteria.getFrequency());
                } else if ("W".equals(riCriteria.getFrequencyType())) {
                    periodDate = currentDate.plusWeeks(riCriteria.getFrequency());
                } else if ("M".equals(riCriteria.getFrequencyType())) {
                    periodDate = currentDate.plusMonths(riCriteria.getFrequency());
                } else if ("Y".equals(riCriteria.getFrequencyType())) {
                    periodDate = currentDate.plusYears(riCriteria.getFrequency());
                }
            } else if ("Q".equals(riCriteria.getPeriodType())) {
                if(riCriteria.getQuantity() == null) {
                    riCriteria.setQuantity(new BigDecimal(0L));
                }
                if(riCriteria.getQuantityCount() == null) {
                    riCriteria.setQuantityCount(new BigDecimal(0L));
                }
                if ("P".equals(riCriteria.getQuantityType())) {
                    quantityCount = riCriteria.getQuantityCount().add(riRecord.getLotQty());
                    int qtyCompare = quantityCount.compareTo( riCriteria.getQuantity() );
                    if ( qtyCompare >= 0 ) {
                        quantityCount = new BigDecimal( 0L );
                    }
                } else if ("L".equals(riCriteria.getQuantityType())) {
                    quantityCount = riCriteria.getQuantityCount().add(new BigDecimal(1L));
                    int qtyCompare = quantityCount.compareTo(riCriteria.getQuantity());
                    if (qtyCompare >= 0) {
                        quantityCount = new BigDecimal(0L);
                    }
                }
            } else if ("E".equals(riCriteria.getPeriodType())) {
                if(riCriteria.getQuantity() == null) {
                    riCriteria.setQuantity(new BigDecimal(0L));
                }
                if(riCriteria.getQuantityCount() == null) {
                    riCriteria.setQuantityCount(new BigDecimal(0L));
                }
                int qtyCompare = riCriteria.getQuantity().compareTo(new BigDecimal(0L));
                if (qtyCompare > 0) {
                    if ("P".equals(riCriteria.getQuantityType())) {
                        quantityCount = riCriteria.getQuantityCount().add(riRecord.getLotQty());
                    } else if ("L".equals(riCriteria.getQuantityType())) {
                        quantityCount = riCriteria.getQuantityCount().add(new BigDecimal(1L));
                    }
                }
            }
            riCriteria.setQuantityCount(quantityCount);
            if(periodDate != null){
                Instant instant = periodDate.atZone(ZoneId.systemDefault()).toInstant();
                riCriteria.setDateNextLoad(Date.from(instant));
            }
            session.saveOrUpdate(riCriteria);
        }
    }

    @Transactional
    public RICriteriaListResponseDTO getRiCriteriaList(RICriteriaRequestDTO req, boolean isFromInterface) throws Throwable {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        String businessUnit = req.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        // get riSetup
        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);

        RiRecord riRecord = receivingDAO.getRiRecord(session, businessUnit, req.getRisn(), null);

        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);

        Date now = utilDAO.getCurrentUTCDate();

        boolean doSave = false;
        if(req.isInitialize() || req.isPreview()) {
            doSave = req.isInitialize();

            if(req.isPreview()) {
                RiRecord newRiRecord = new RiRecord();
                copyProperties(riRecord, newRiRecord);
                riRecord = newRiRecord;

                if (StringUtils.isNotEmpty(req.getReceiverNum()) && !StringUtils.equals(riRecord.getReceiverNum(), req.getReceiverNum())) {
                    riRecord.setReceiverNum(req.getReceiverNum());
                }
                if (StringUtils.isNotEmpty(req.getPartNumber()) && !StringUtils.equals(riRecord.getPartNumber(), req.getPartNumber())) {
                    riRecord.setPartNumber(req.getPartNumber());
                }
                if (StringUtils.isNotEmpty(req.getCommRefNum()) && !StringUtils.equals(riRecord.getCommRefNum(), req.getCommRefNum())) {
                    riRecord.setCommRefNum(req.getCommRefNum());
                }
                if (StringUtils.isNotEmpty(req.getPartGroup()) && !StringUtils.equals(riRecord.getPartGroup(), req.getPartGroup())) {
                    riRecord.setPartGroup(req.getPartGroup());
                }
                if (StringUtils.isNotEmpty(req.getPoNumber()) && !StringUtils.equals(riRecord.getPoNumber(), req.getPoNumber())) {
                    riRecord.setPoNumber(req.getPoNumber());
                }
                if (StringUtils.isNotEmpty(req.getLineNumber()) && !StringUtils.equals(!isNull(riRecord.getLineNumber()) ? riRecord.getLineNumber().toString() : "", req.getLineNumber())) {
                    try {
                        riRecord.setLineNumber(Long.valueOf(req.getLineNumber()));
                    } catch (Exception e) {
                    }
                }
                if (StringUtils.isNotEmpty(req.getPartFamily()) && !StringUtils.equals(riRecord.getPartFamily(), req.getPartFamily())) {
                    riRecord.setPartFamily(req.getPartFamily());
                }
                if (StringUtils.isNotEmpty(req.getLotQty()) && !StringUtils.equals(!isNull(riRecord.getLotQty()) ? riRecord.getLotQty().toString() : "", req.getLotQty())) {
                    try {
                        riRecord.setLotQty(new BigDecimal(req.getLotQty()));
                    } catch (Exception e) {
                    }
                }
                if (StringUtils.isNotEmpty(req.getCustomerNumber()) && !StringUtils.equals(riRecord.getCustomerNumber(), req.getCustomerNumber())) {
                    riRecord.setCustomerNumber(req.getCustomerNumber());
                }

                if(StringUtils.isNotEmpty(req.getProgramCode()) && !StringUtils.equals(riRecord.getProgramCode(), req.getProgramCode())) {
                    riRecord.setProgramCode(req.getProgramCode());
                }
            }

            if(req.isInitialize()) {
                //validate the serial numbers passed in
                if (!"T".equals(req.getReinspect()) && !"N".equals(riSetup.getCheckDupPnSn())) {
                    List<String> serialNumbers = getSerialList(req.getSerialList());
                    if (serialNumbers != null && !serialNumbers.isEmpty()) {
                        List<RiTransact> curList = receivingDAO.getRiTransactForListActive(session, riRecord.getPartNumber(), buList, riRecord.getReceiverNum(), serialNumbers, riRecord.getInspOrigin());

                        if (!curList.isEmpty()) {
                            if ("M".equals(riSetup.getCheckDupPnSn())) {
                                response.setMessage("DUP_SN_FOR_INSPECT_WARN");
                            } else {
                                response.setMessage("DUP_SN_FOR_INSPECT");
                            }
                            return response;
                        }
                    }
                }

                //Commented out this portion as we are not checking for automation during initialize, it is being done on save after the validations
                //Added this portion in the else part : Change has been done due to requirement added for TFS- 2383953 and to accommodate expected behaviour of TFS-2321845
//                if(req.isCheckForAutomation() && !"S".equals(riRecord.getInspOrigin())) {
//                    boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
//                    if(!isFaiRequired) {
//                        //Check for automated completion using certified supplier and part
//                        if("T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
//                            boolean supplierCertified = isSupplierCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
//                            boolean partNonCertified = !isReceiverPartCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()), "T".equals(gBusinessUnit.getHostOrganizationAslEnabled()), supplierCertified);
//                            if(supplierCertified || !partNonCertified) {
//                                if("T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF()) && supplierCertified ) {
//                                    //Do not automate
//                                    if(!partNonCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else {
//                                        //Do Nothing
//                                    }
//                                } else { //if("F".equals(gBusinessUnit.getAutoProcessRiCertNotPnF())){
//                                    //vaidate RI_PARAMETER
//                                    //requirement AG-40186-0015.14 - AG-40186-0015.23
//                                    if("S".equals(riSetup.getUseSupOrPnCert()) && supplierCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else if("P".equals(riSetup.getUseSupOrPnCert()) && !partNonCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else if("B".equals(riSetup.getUseSupOrPnCert()) && (supplierCertified || !partNonCertified)) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    }
//                                }
//                            } else {
//                                //Do nothing
//
//                            }
//                        }
//                        //Check for automated completion using matching completed source inspection
//                        if("T".equals(gBusinessUnit.getAutoProcessRiSrcClose())) {
//                            List<RiRecord> matchedSourceInspections = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(), riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty(), "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
//                            if ((!matchedSourceInspections.isEmpty()) && (matchedSourceInspections.size() > 0)) {
//                                    RiRecord sourceInspection = matchedSourceInspections.get(0);
//                                    response.setSourceInspection(sourceInspection.getReceiverNum());
//                                    response.setMessage("MATCHING_SOURCE_INSPECTION_FOUND");
//                                    return response;
//                            }
//                        }
//                    }
//                }

                String criteriaValidationMessage = validateIfCriteriaExistsForReceiver(session, riRecord, riSetup, req.getFaiIncomplete(), buList, isFromInterface);
                if(!isNullorEmpty(criteriaValidationMessage)) {
                    response.setMessage(criteriaValidationMessage);
                    return response;
                }
            }

            if(!isNull(itemMaster)) {
                if(StringUtils.isEmpty(riRecord.getCommRefNum()) || "T".equals(riSetup.getUseItemMasterCommRefNum())) {
                    riRecord.setCommRefNum(itemMaster.getCommRefNum());
                }
                if(StringUtils.isEmpty(riRecord.getPartGroup()) || "T".equals(riSetup.getUseItemMasterPartGroup())) {
                    riRecord.setPartGroup(itemMaster.getPartGroup());
                }
                if(StringUtils.isEmpty(riRecord.getPartFamily()) || "T".equals(riSetup.getUseItemMasterPartFamily())) {
                    riRecord.setPartFamily(itemMaster.getPartFamily());
                }
                if(!isNullorEmpty(itemMaster.getDfltLocationAccept())) {
                    riRecord.setLocationAccept(itemMaster.getDfltLocationAccept());
                } else {
                    if (!isNullorEmpty(riRecord.getWarehouse())) {
                        List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), buList);
                        if ( warehouseList!= null && warehouseList.size()>0) {
                            riRecord.setLocationAccept(warehouseList.get(0).getLocationAccept());
                        }
                    }
                }
            }

            // updateRelation and save the values passed in
            if(StringUtils.isNotEmpty(req.getPartRevision()) && !StringUtils.equals(riRecord.getPartRevision(), req.getPartRevision())) {
                riRecord.setPartRevision(req.getPartRevision());
            }
            if(StringUtils.isNotEmpty(req.getManufacturer()) && !StringUtils.equals(riRecord.getManufacturer(), req.getManufacturer())) {
                riRecord.setManufacturer(req.getManufacturer());
            }
            if(StringUtils.isNotEmpty(req.getFactoryCode()) && !StringUtils.equals(riRecord.getFactoryCode(), req.getFactoryCode())) {
                riRecord.setFactoryCode(req.getFactoryCode());
            }
            if(StringUtils.isNotEmpty(req.getLocation()) && !StringUtils.equals(riRecord.getLocation(), req.getLocation())) {
                riRecord.setLocation(req.getLocation());
            }
            if(StringUtils.isNotEmpty(req.getSupplier()) && !StringUtils.equals(riRecord.getSupplier(), req.getSupplier())) {
                riRecord.setSupplier(req.getSupplier());
            }
            if(StringUtils.isNotEmpty(req.getSiteCode()) && !StringUtils.equals(riRecord.getSiteCode(), req.getSiteCode())) {
                riRecord.setSiteCode(req.getSiteCode());
            }
            if(StringUtils.isNotEmpty(req.getIitype()) && !StringUtils.equals(riRecord.getIitype(), req.getIitype())) {
                riRecord.setIitype(req.getIitype());
            }
            if(StringUtils.isNotEmpty(req.getPartGroup()) && !StringUtils.equals(riRecord.getPartGroup(), req.getPartGroup())) {
                riRecord.setPartGroup(req.getPartGroup());
            }
            if(StringUtils.isNotEmpty(req.getCommRefNum()) && !StringUtils.equals(riRecord.getCommRefNum(), req.getCommRefNum())) {
                riRecord.setCommRefNum(req.getCommRefNum());
            }
            if(StringUtils.isNotEmpty(req.getProgramCode()) && !StringUtils.equals(riRecord.getProgramCode(), req.getProgramCode())) {
                riRecord.setProgramCode(req.getProgramCode());
            }
            if(StringUtils.isNotEmpty(req.getReinspect())) {
                String reinspect = req.getReinspect().toUpperCase();
                if(reinspect.length() > 1) {
                    reinspect = reinspect.substring(0, 1);
                }
                if("T".equals(reinspect)) {
                    reinspect = "T";
                } else {
                    reinspect = "F";
                }
                if(!StringUtils.equals(riRecord.getReinspect(), reinspect)) {
                    riRecord.setReinspect(req.getReinspect());
                }
            }

            if(req.isInitialize() && riRecord.getQtyOpen().compareTo(BigDecimal.ZERO) != 0) {
                riRecord.setInspStatus("S");
            }

            riRecord.setDateInsp(now);
            riRecord.setStartedBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            riRecord.setInspBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            riRecord.setWhoModified(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            if(req.getSelectedSourceInspection() != null && req.getSelectedSourceInspection() != 0) {
                RiRecord sourceInspection = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getSelectedSourceInspection(), null);
                if(sourceInspection !=  null) {
                    riRecord.setSrcsn(sourceInspection.getRisn());
                    riRecord.setSrcDateInserted(sourceInspection.getSrcDateInserted());
                }
            }
            if("T".equals(riRecord.getFromHost()) && !"D365".equals(riRecord.getHostMrpType())) {
                riRecord.setHostInspId(riRecord.getHostInspId() == null ? 1L : riRecord.getHostInspId() + 1);
            }
            if (doSave) {
                receivingDAO.saveRiRecord(session, riRecord);

                List<RiSubTierAssociation> riSubTierAssociations = req.getRiSubTierAssociations();
                if (riSubTierAssociations != null && riSubTierAssociations.size() > 0) {
                    SaveRiSubTierAssociationRequestDTO saveRiSubTierAssociation = new SaveRiSubTierAssociationRequestDTO();
                    saveRiSubTierAssociation.setRiSubTierAssociations(req.getRiSubTierAssociations());
                    saveRiSubTierAssociation.setRiRecordPk(riRecord.getRiRecordPk());
                    saveRiSubTierAssociation.setRiRecordRevision(riRecord.getRevision());
                    SaveRiSubTierAssociation(saveRiSubTierAssociation, isFromInterface);
                }

                    // Only process serialList if it's not null
                    if (req.getSerialList() != null) {
                        for (RiTransact rt : req.getSerialList()) {
                            if (rt.getRiTransactPk() != 0) {
                                transactMinInfo(rt, riRecord);
                                rt.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                                riTransactDAO.saveRiTransact(session, rt);
                            }
                        }
                    }

            }
        }

        List<RICriteriaRecordDTO> recList = new ArrayList<>();
        List<RiTransact> transactList = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), businessUnit);
        // convert to RICriteriaRecordDTO
        if(req.isInitialize() || req.isPreview()) {

            String commRefNum = riRecord.getCommRefNum();
            String partGroup = riRecord.getPartGroup();

            if(!isNull(itemMaster)) {
                if(StringUtils.isEmpty(commRefNum)) {
                    commRefNum = itemMaster.getCommRefNum();
                }
                if(StringUtils.isEmpty(partGroup)) {
                    partGroup = itemMaster.getPartGroup();
                }
            }
            Set<String> clauses = new HashSet<>();
            List<PoLineClauseCodeRelationDTO> poClauses = null;
            List<PartGroupClauseCodeRelationDTO> pgrpClauses = null;
            if (StringUtils.isNotEmpty(riRecord.getPoNumber()) && riRecord.getLineNumber() != null) {
                poClauses = receivingDAO.getPoLineClauseCodesForRiInitiation(session, buList, riRecord.getPoNumber(), riRecord.getLineNumber(), riRecord.getReleaseNum());
            }
            if (StringUtils.isNotEmpty(riRecord.getPartGroup())) {
                pgrpClauses = gPartGroupDAO.listPartGroupClauseCodeRelations(session, riRecord.getPartGroup(), buList);
            }

            // Clauses
            if (req.isInitialize()) {
                if (poClauses != null) {
                    for (PoLineClauseCodeRelationDTO poDto : poClauses) {
                        if (clauses.contains(poDto.getClauseCode())) {
                            continue;
                        }
                        copyClause(session, riRecord.getRisn(), businessUnit, poDto.getClauseCode(), poDto.getClauseMtsn(), poDto.getOrigBusinessUnit(), poDto.getAttachmentGrp());
                        clauses.add(poDto.getClauseCode());
                    }
                }
                if (pgrpClauses != null) {
                    for (PartGroupClauseCodeRelationDTO pgDto : pgrpClauses) {
                        if (clauses.contains(pgDto.getClauseCode())) {
                            continue;
                        }
                        copyClause(session, riRecord.getRisn(), businessUnit, pgDto.getClauseCode(), pgDto.getClauseMtsn(), pgDto.getOrigBusinessUnit(), pgDto.getAttachmentGrp());
                        clauses.add(pgDto.getClauseCode());
                    }
                }
            }
            /**
             *
             */
            List<InspectionPlanDTO> res = getCriteriaList(session, buList, riSetup, riRecord, "T".equals(req.getFaiIncomplete()), isFromInterface);
            response = checkIfInspectionPlanDTOisEmptyOrNot(res, riSetup, riRecord, gBusinessUnit, businessUnit, session, buList, itemMaster);
            if(!isNullorEmpty(response.getMessage())) {
                return response;
            }

            String busUnit;
            if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
                busUnit = gBusinessUnit.getParentBu();
            } else {
                busUnit = gBusinessUnit.getBusinessUnit();
            }

            RiMaster riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "A");
            if(riMaster == null){
                String riMasterBU = "T".equals(gBusinessUnit.getControlInspectionsAtMbu()) ?
                        businessUnitService.getValidParentBu(gBusinessUnit) : businessUnit;
                RiSampleLevelSaveUpdateRequestDTO riMasterCreateRequest = riCodeMaintenanceService.buildRiMasterSampleLevelDTO(riRecord, riSetup, riMasterBU, true, null);
                RiSampleLevelSaveUpdateRequestDTO riMasterCreateResponse = riCodeMaintenanceService.saveUpdateRiSampleLevel(riMasterCreateRequest);
                riMaster = riMasterCreateResponse.getRiMaster();
            }

            //
            long ordCnt = 0;

            //filter
            this.filterSpecificCriteria(res, riRecord.getLotQty());
            for(InspectionPlanDTO dto : res) {
                ReceiverResult receiverResult;
                if ("S".equals(riRecord.getInspOrigin())) {
                    receiverResult = new RiSrcResult();
                } else {
                    receiverResult = new RiResult();
                }

                List<RiNumResult> numList = new ArrayList<>();

                ordCnt += 10;

                logger.debug(" aaCriteriaRows start--------------");
                addCriteriaRows(session, doSave, receiverResult, numList, riRecord, riSetup, riMaster, ordCnt, dto, transactList, buList, req.isInitialize(), isFromInterface);
                logger.debug(" aaCriteriaRows end--------------");

                if(!"H".equals(receiverResult.getCritType())) {
                    for(RiNumResult numRes : numList) {
                        RICriteriaRecordDTO critRec = new RICriteriaRecordDTO();
                        copyProperties(receiverResult, critRec);

                        critRec.setSerialNum(numRes.getSerialNum());
                        critRec.setPiece(numRes.getPiece());
                        critRec.setMeasure(numRes.getMeasure());
                        critRec.setSpecMin(dto.getSpecMin());
                        critRec.setTarget(dto.getTarget());
                        critRec.setSpecMax(dto.getSpecMax());
                        critRec.setUnits2(dto.getUnits2());
                        critRec.setMinDecimalPrecision(dto.getMinDecimalPrecision());
                        critRec.setPreloadQtyType(dto.getPreloadQtyType());
                        critRec.setNumberRowsPerPiece(dto.getNumberRowsPerPiece());
                        critRec.setMeasurementType(numRes.getMeasurementType());
                        critRec.setActionCode(numRes.getActionCode());
                        critRec.setFindingCode(numRes.getFindingCode());
                        critRec.setRiNumResultPk(numRes.getRiNumResultPk());
                        critRec.setNumCritType(numRes.getCritType());
                        critRec.setCritDesc(dto.getCritDesc());
                        critRec.setNumResultSn(numRes.getNumResultSn());
                        critRec.setInstMtsn(dto.getInstMtsn());
                        critRec.setAttachmentGrp(dto.getAttachmentGrp());
                        critRec.setAttachmentGrpViewable(dto.getAttachmentGrpViewable());
                        critRec.setToleranceType(dto.getToleranceType());
                        critRec.setFirstarticle(dto.getFirstarticle());
                        critRec.setMachineDataTestName(dto.getMachineDataTestName());
                        critRec.setMachineCapable(dto.getMachineCapable());
                        critRec.setMachineDataDeviceId(dto.getMachineDataDeviceId());
                        critRec.setMachineDataRetrievalMethod(dto.getMachineDataRetrievalMethod());
                        if ("X".equals(receiverResult.getCritType())) {
                            critRec.setCritDesc(receiverResult.getBlankCritDesc());
                        }
                        critRec.setGdtPrimary(dto.getGdtPrimary());
                        critRec.setGdtDescription(dto.getGdtDescription());
                        recList.add(critRec);
                    }
                }
            }

            //Remove the hidden criteria
            removeHiddenCriteria(res);

        } else {

            if(req.isCheckForAutomation() && !"S".equals(riRecord.getInspOrigin())) {
                boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
                if(!isFaiRequired) {
                    if("T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
                        boolean supplierCertified = isSupplierCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
                        boolean partNonCertified = !isReceiverPartCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()), "T".equals(gBusinessUnit.getHostOrganizationAslEnabled()), supplierCertified);
                        if(supplierCertified || !partNonCertified) {
                            if("T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF()) && supplierCertified ) {
                                //Do not automate
                                if(!partNonCertified) {
                                    response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
                                    return response;
                                } else {
                                    //Do Nothing
                                }
                            } else { //if("F".equals(gBusinessUnit.getAutoProcessRiCertNotPnF())){
                                //vaidate RI_PARAMETER
                                //requirement AG-40186-0015.14 - AG-40186-0015.23
                                if("S".equals(riSetup.getUseSupOrPnCert()) && supplierCertified) {
                                    response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
                                    return response;
                                } else if("P".equals(riSetup.getUseSupOrPnCert()) && !partNonCertified) {
                                    response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
                                    return response;
                                } else if("B".equals(riSetup.getUseSupOrPnCert()) && (supplierCertified || !partNonCertified)) {
                                    response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
                                    return response;
                                }
                            }
                        } else {
                            //Do nothing

                        }
                    }

                    if("T".equals(gBusinessUnit.getAutoProcessRiSrcClose())) {
                        List<RiRecord> matchedSourceInspections = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(), riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty(), "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
                        if ((!matchedSourceInspections.isEmpty()) && (matchedSourceInspections.size() > 0)) {
                            RiRecord sourceInspection = matchedSourceInspections.get(0);
                            response.setSourceInspection(sourceInspection.getReceiverNum());
                            response.setMessage("MATCHING_SOURCE_INSPECTION_FOUND");
                            return response;
                        }
                    }
                }
            }


            boolean isRiNumResultEmpty = (riResultDAO.getRiNumResults(req.getRisn(), req.getBusinessUnit()).isEmpty());

            List<Long> existingRiNumResultPkList = new ArrayList<>();
            boolean isRiNumResultPartiallyEmpty = false;
            if(!isRiNumResultEmpty) {
                existingRiNumResultPkList = riResultDAO.getExistingCriteriaPkList(businessUnit, riRecord.getRisn(),
                        "S".equals(riRecord.getInspOrigin()) ? "RI_SRC_RESULT" : "RI_RESULT");
                Long expectedRiNumResultCount = receivingDAO.getExpectedRiNumResultCount(buList, req.getRisn(), riRecord.getInspOrigin());
                isRiNumResultPartiallyEmpty = expectedRiNumResultCount.compareTo((long) existingRiNumResultPkList.size()) > 0;
            }

            if(isRiNumResultEmpty) {
                List<InspectionPlanDTO> res = getCriteriaList(session, buList, riSetup, riRecord, "T".equals(req.getFaiIncomplete()), isFromInterface);
                response = checkIfInspectionPlanDTOisEmptyOrNot(res, riSetup, riRecord, gBusinessUnit, businessUnit, session, buList, itemMaster);
                if (!isNullorEmpty(response.getMessage())) {
                    return response;
                }
                //filter
                this.filterSpecificCriteria(res, riRecord.getLotQty());
                populateRiNumResultForRiRecordsWithStartedState(session, riRecord, businessUnit, res, transactList, isFromInterface, true);
            } else if(isRiNumResultPartiallyEmpty) {
                addAdditionalCritsToRiNumResult(session, riRecord, businessUnit, existingRiNumResultPkList, transactList, isFromInterface);
            }
            // Pull from RI_RESULT
            if(!req.isPreview()){
                recList = receivingDAO.getRiCriteriaRecords(session, buList, req.getRisn(), "T".equals(riSetup.getReqCritApproval()), riRecord.getInspOrigin());
            }
        }
        calculateStandardDeviationForRI(recList);
        response.setRiCriteriaRecords(recList);
        
        // After criteria is loaded successfully during initiation, auto-change status to "S" if autoChangeStatusToStarted
        if(req.isInitialize() && isNullorEmpty(response.getMessage()) && Boolean.TRUE.equals(req.getAutoChangeStatusToStarted())) {
            logger.info("Auto-changing inspection status to S for RISN: " + riRecord.getRisn());
            riRecord.setInspStatus("S");
            riRecord.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(session, riRecord);
            response.setRiRecord(riRecord);
        }
        
        return response;
    }

    private void populateRiNumResultForRiRecordsWithStartedState(Session session, RiRecord riRecord, String businessUnit, List<InspectionPlanDTO> res, List<RiTransact> transactList, boolean isFromInterface, boolean shouldPopulateAdditionalCrit) throws Throwable {
        List<Long> fetchedReceiverResultPkList = new ArrayList<>();
        for (InspectionPlanDTO dto : res) {
            ReceiverResult receiverResult;
            boolean isNewCriteria = false;
            if ("S".equals(riRecord.getInspOrigin())) {
                receiverResult = new RiSrcResult();
                RiSrcResult riSrcResult = riResultDAO.getRiSrcResult(businessUnit, riRecord.getRisn(), dto.getCritCode());
                if(riSrcResult == null) {
                    isNewCriteria = true;
                }
                if(!isNewCriteria) {
                    copyProperties(riSrcResult, receiverResult, PropertyHelper.getNullPropertyNames(riSrcResult));
                    if(shouldPopulateAdditionalCrit) {
                        fetchedReceiverResultPkList.add(riSrcResult.getRiSrcResultPk());
                    }
                }
            } else {
                receiverResult = new RiResult();
                RiResult riResult = riResultDAO.getRiResult(businessUnit, riRecord.getRisn(), dto.getCritCode(),
                        isNull(dto.getCritSn()) ? 0L : dto.getCritSn(), dto.getCritType());
                if(riResult == null) {
                    isNewCriteria = true;
                }
                if(!isNewCriteria) {
                    copyProperties(riResult, receiverResult, PropertyHelper.getNullPropertyNames(riResult));
                    if(shouldPopulateAdditionalCrit) {
                        fetchedReceiverResultPkList.add(riResult.getRiResultPk());
                    }
                }
            }
            if(isNewCriteria) {
                continue;
            }

            List<RiNumResult> numList = new ArrayList<>();
            getNumResults(session, true, numList, receiverResult, dto, transactList, riRecord.getRisn(), isFromInterface);
        }

        if(shouldPopulateAdditionalCrit) {
            addAdditionalCritsToRiNumResult(session, riRecord, businessUnit, fetchedReceiverResultPkList, transactList, isFromInterface);
        }
    }

    private void addAdditionalCritsToRiNumResult(Session session, RiRecord riRecord, String businessUnit, List<Long> fetchedReceiverResultPkList, List<RiTransact> transactList, boolean isFromInterface) throws Throwable {
        List<ReceiverResult> critList = new ArrayList<>();
        switch (riRecord.getInspOrigin()) {
            case "S":
                critList.addAll(riResultDAO.getRiSrcResultList(businessUnit, riRecord.getRisn())
                        .stream()
                        .filter(record -> !fetchedReceiverResultPkList.contains(record.getRiSrcResultPk()))
                        .toList());
                break;
            default:
                critList.addAll(riResultDAO.getRiResultList(businessUnit, riRecord.getRisn())
                        .stream()
                        .filter(record -> !fetchedReceiverResultPkList.contains(record.getRiResultPk()))
                        .toList());
                break;
        }
        List<String> critCodeList = critList.stream().map(receiverResult -> stringToSQLString(receiverResult.getCritCode())).toList();
        List<RiCommCritHist> riCommCritHistList = riCommCritDAO.getRiCommCritHistList(riRecord.getRisn(), critCodeList, riRecord.getBusinessUnit());
        List<InspectionPlanDTO> inspectionPlanDTOList = new ArrayList<>();
        for (ReceiverResult receiverResult : critList) {
            if(receiverResult.getCritType().equals("X")) {
                RiNumResult riNumResult = buildNumResult(riRecord.getRisn(), businessUnit, null, receiverResult.getCritCode(), receiverResult.getCritSn(), "X", "A", null, false);
                riResultDAO.saveRiNumResult(session, riNumResult);
            } else {
                List<RiCommCritHist> critHistList = riCommCritHistList.stream()
                        .filter(critHist -> critHist.getCritCode().equals(receiverResult.getCritCode())
                                && (critHist.getCritSn().compareTo(receiverResult.getCritSn()) == 0)
                                && critHist.getCritRev().compareTo(receiverResult.getCritRev()) == 0)
                        .toList();
                if(!isListNullOrEmpty(critHistList)) {
                    RiCommCritHist riCommCritHist = critHistList.get(0);
                    InspectionPlanDTO dto = new InspectionPlanDTO();
                    copyProperties(riCommCritHist, dto, PropertyHelper.getNullPropertyNames(riCommCritHist));
                    dto.setCritType(receiverResult.getCritType());
                    inspectionPlanDTOList.add(dto);
                }
            }
        }
        if(inspectionPlanDTOList.size() > 0) {
            populateRiNumResultForRiRecordsWithStartedState(session, riRecord, businessUnit, inspectionPlanDTOList, transactList, isFromInterface, false);
        }
    }

    private RICriteriaListResponseDTO checkIfInspectionPlanDTOisEmptyOrNot(List<InspectionPlanDTO> res, RiSetup riSetup, RiRecord riRecord, GBusinessUnit gBusinessUnit, String businessUnit, Session session, List<String> buList, GItemMaster itemMaster) {
       RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();
        if(res == null || res.isEmpty()) {
            // get default?
            if("T".equals(riSetup.getUseDefIfnoCrit())) {
                InspectionPlanRequestDTO critReq = new InspectionPlanRequestDTO();
                critReq.setPartNumber(riRecord.getPartNumber());
                critReq.setPartRev(riRecord.getPartRevision());
                critReq.setSupplier(riRecord.getSupplier());
                critReq.setSiteCode(riRecord.getSiteCode());
                critReq.setPoNumber(riRecord.getPoNumber());
                critReq.setPoLine(riRecord.getLineNumber());
                critReq.setManufacturer(riRecord.getManufacturer());
                critReq.setCustomer(riRecord.getCustomerNumber());
                critReq.setPartGroup(itemMaster.getPartGroup());
                critReq.setCommodity(itemMaster.getCommRefNum());
                String parentBu = isNullorEmpty(gBusinessUnit.getParentBu())? businessUnit : gBusinessUnit.getParentBu();
                res.addAll(receivingDAO.getInspectionPlanForDefaultCriteria(session, buList, parentBu, riSetup.getIgnorePartRev(), critReq));
            } else {
                StringBuilder sb = new StringBuilder(184);
                if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt1())) {
                    sb.append(riSetup.getNoCritCmnt1());
                }
                if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt2())) {
                    if(sb.length() > 0) {
                        sb.append("\n");
                    }
                    sb.append(riSetup.getNoCritCmnt2());
                }
                if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt3())) {
                    if(sb.length() > 0) {
                        sb.append("\n");
                    }
                    sb.append(riSetup.getNoCritCmnt3());
                }
                response.setMessage(sb.toString());
                return response;
            }
        }
        return response;
    }

    private String validateIfCriteriaExistsForReceiver(Session session,
                                                       RiRecord riRecord,
                                                       RiSetup riSetup,
                                                       String faiIncomplete,
                                                       List<String> buList,
                                                       boolean isFromInterface) throws Exception {
        String message = "";
        List<InspectionPlanDTO> res = getCriteriaList(session, buList, riSetup, riRecord, "T".equals(faiIncomplete), isFromInterface);
        if((res == null || res.isEmpty()) && !"T".equals(riSetup.getUseDefIfnoCrit())){
            StringBuilder sb = new StringBuilder(184);
            if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt1())) {
                sb.append(riSetup.getNoCritCmnt1());
            }
            if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt2())) {
                if(sb.length() > 0) {
                    sb.append("\n");
                }
                sb.append(riSetup.getNoCritCmnt2());
            }
            if(StringUtils.isNotEmpty(riSetup.getNoCritCmnt3())) {
                if(sb.length() > 0) {
                    sb.append("\n");
                }
                sb.append(riSetup.getNoCritCmnt3());
            }
            message = sb.toString();
        }
        return message;
    }


    private Date calculateShelfLifeExpirationDate(Date dateRec, GItemMaster itemMaster) {
        Date shelfLifeExpirationDate = null;
        if (!isNull(itemMaster) && !isNull(itemMaster) && "T".equals(
                itemMaster.getTraceByShelfLife()) && itemMaster.getShelfLife() != null &&
                (itemMaster.getShelfLife() > 0)) {
            shelfLifeExpirationDate = DateUtils.addDay(
                            dateRec,
                            Math.toIntExact(itemMaster.getShelfLife()));

        }
        return shelfLifeExpirationDate;
    }

    private void filterSpecificCriteria(List<InspectionPlanDTO> riCriteriaList, BigDecimal lotQty) throws Exception {
        for(Iterator<InspectionPlanDTO> iterator = riCriteriaList.iterator(); iterator.hasNext(); ){
            InspectionPlanDTO riCriteria = iterator.next();
            boolean loadThisCrit = true;
            boolean loadCritHidden = false;

            BigDecimal totalQuantity = new BigDecimal(0L);
            if (lotQty != null) {
                totalQuantity = lotQty;
            }
            BigDecimal qtyCountPlusOne = new BigDecimal(0L);
            if (riCriteria.getQuantityCount() != null) {
                totalQuantity = riCriteria.getQuantityCount().add(lotQty);
                qtyCountPlusOne = riCriteria.getQuantityCount().add(new BigDecimal(1L));
            }
            int qtyCompare = 0;
            int totalQtyCompare = 1;
            int qtyPlusOneCompare = 1;
            if (riCriteria.getQuantity() != null ) {
                qtyCompare = ((new BigDecimal(0L)).compareTo(riCriteria.getQuantity()));
                totalQtyCompare = totalQuantity.compareTo(riCriteria.getQuantity());
                qtyPlusOneCompare = qtyCountPlusOne.compareTo(riCriteria.getQuantity());
            }

            Date currentDBDate = dateUtils.getCurrentUTCDate();
            if (("S".equals(riCriteria.getPeriodType()) && (!isNull(riCriteria.getDateNextLoad()) && riCriteria.getDateNextLoad().after(currentDBDate)))) {
                loadThisCrit = false;
            }
            if (("E".equals(riCriteria.getPeriodType()))) {
                if (!isNull(riCriteria.getDateExpires()) && riCriteria.getDateExpires().before(currentDBDate)) {
                    loadThisCrit = false;
                }
                if ("L".equals(riCriteria.getQuantityType()) && (qtyPlusOneCompare == 1)) {
                    loadThisCrit = false;
                }
                if("P".equals(riCriteria.getQuantityType()) && (totalQtyCompare == 1)) {
                    loadThisCrit = false;
                }
            }
            if (("Q".equals(riCriteria.getPeriodType()) && ("P".equals(riCriteria.getQuantityType())) && (totalQtyCompare <= 0))) {
                loadCritHidden = true;
            }
            if (("Q".equals(riCriteria.getPeriodType()) && ("L".equals(riCriteria.getQuantityType())) && (qtyPlusOneCompare <= 0))) {
                loadCritHidden = true;
            }

            if (!loadThisCrit) {
                iterator.remove();
            }
            if(loadCritHidden) {
                riCriteria.setCritType("H");
            }
        }
    }

    private Boolean criteriaIsFail(RICriteriaRecordDTO rec) {
        if(rec.getAttribute() != null) {
            if("FAIL".equals(rec.getAttribute())) {
                return true;
            } else {
                return false;
            }
        }
        if("T".equals(rec.getMeasurementReq())) {
            BigDecimal measure = rec.getMeasure();
            BigDecimal min = rec.getSpecMin();
            BigDecimal max = rec.getSpecMax();
            if(measure == null) {
                return null;
            }
            if(min != null && measure.compareTo(min) < 0) {
                return true;
            }
            if(max != null && measure.compareTo(max) > 0) {
                return true;
            }
        }
        return false;
    }

    private void validateCriteriaList(List<RICriteriaRecordDTO> critList, List<String> buList, RiSetup riSetup, RiRecord riRecord,
                                      List<String> warningsAccepted, Map<String, String[]> fails, boolean isCompleting) throws Exception {
        ResultAndMessage resultPair;

        BigDecimal max = null;
        BigDecimal min = null;
        ValidationType validationType;
        long passCnt = 0;
        long failCnt = 0;
        long sampleSize = 0;

        String critCode = null;
        Map<String, String> serialPieceMap = new HashMap<>();

        for(RICriteriaRecordDTO rec : critList) {
            if(critCode == null) {
                critCode = rec.getCritCode();
            }
            if(sampleSize == 0 && rec.getSampleSize() != null) {
                sampleSize = rec.getSampleSize().longValue();
            }
            if(max == null) {
                max = rec.getSpecMax();
            }
            if(min == null) {
                min = rec.getSpecMin();
            }
            if("V".equals(rec.getMeasurementType()) && (rec.getSpecMax() == null || rec.getSpecMin() == null)) {
                // pull min/max from criteria
                RiCommCrit commCrit = riCommCritDAO.getRiCommonCriteria(critCode, buList);
                if(commCrit != null) {
                    max = (max == null ? commCrit.getSpecMax() : max);
                    min = (min == null ? commCrit.getSpecMin() : min);
                }
                RiCriteria crit = riCriteriaDAO.getRiCriteria(rec.getCritSn(), rec.getCritRev(), buList);
                if(crit != null) {
                    max = (max == null ? crit.getSpecMax() : max);
                    min = (min == null ? crit.getSpecMin() : min);
                }
                rec.setSpecMax(max);
                rec.setSpecMin(min);
            }

            boolean isFail = false;

            if(countRiResultRows(rec.getRiResultPk(), critList) != 1 || rec.getSampleSize() == BigDecimal.ONE) {
                Boolean isCriteriaFailed = criteriaIsFail(rec);
                if (Boolean.TRUE.equals(isCriteriaFailed)) {
                    isFail = true;
                    failCnt++;
                } else if (Boolean.FALSE.equals(isCriteriaFailed)) {
                    passCnt++;
                }
            } else {
                failCnt += !isNull(rec.getFailQty()) ? rec.getFailQty().longValue() : 0;
                passCnt += !isNull(rec.getPassQty()) ? rec.getPassQty().longValue() : 0;
                isFail = failCnt > 0;
            }
            // defect code
            if(StringUtils.isEmpty(rec.getDefectCode()) && isFail) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(true);
                String temp = riSetup.getFrcDefectCodeFailCrit();
                switch(temp) {
                    case "N":
                        validationType = ValidationType.Off;
                        break;
                    case "M":
                        validationType = ValidationType.Lookup;
                        resultPair.setIsSuccessful(false);
                        resultPair.setMessage("ENTER_DEFECT_ON_FAILED_CRITERIA");
                        break;
                    case "P":
                        validationType = ValidationType.Validation;
                        resultPair.setIsSuccessful(false);
                        resultPair.setMessage("DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA");
                        break;
                    default:
                        validationType = ValidationType.Off;
                        break;
                }
                addThisFailure(fails, resultPair, validationType, critCode, warningsAccepted);
            }

            // result text
            if(StringUtils.isEmpty(rec.getResultText())) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(true);
                String temp = riSetup.getReqResultText();
                switch(temp) {
                    case "N":
                        validationType = ValidationType.Off;
                        break;
                    case "M":
                        validationType = ValidationType.Lookup;
                        resultPair.setIsSuccessful(false);
                        resultPair.setMessage("RESULT_TEXT_NOT_ENTERED_ON_CRITERIA");
                        break;
                    case "P":
                        validationType = ValidationType.Validation;
                        resultPair.setIsSuccessful(false);
                        resultPair.setMessage("ENTER_RESULT_TEXT_FOR_CRITERIA");
                        break;
                    default:
                        validationType = ValidationType.Off;
                        break;
                }
                addThisFailure(fails, resultPair, validationType, critCode, warningsAccepted);
            }

            // serial number check
//            if(StringUtils.isEmpty(rec.getSerialNum()) && ("T".equals(riRecord.getIsSerialized()) || "T".equals(riRecord.getIsLotSerial()))) {
            if(StringUtils.isEmpty(rec.getSerialNum()) && "T".equals(riRecord.getIsSerialized())) {  //Check only if serialized receipt
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(true);
                String temp = riSetup.getRequireSerialMeasurements();
                if("T".equals(temp) && "V".equals(rec.getMeasurementType())) {
                    validationType = ValidationType.Validation;
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage("ENTER_SERIAL_FOR_VARIABLE_CRITERIA");
                } else {
                    validationType = ValidationType.Off;
                }

                addThisFailure(fails, resultPair, validationType, "serialNum", warningsAccepted);
            }

            // serial dup Check
            String serialNum = rec.getSerialNum();
            if(StringUtils.isNotEmpty(serialNum)) {
                String piece = rec.getPiece();
                String mapPiece = serialPieceMap.get(serialNum);
                if(mapPiece == null) {
                    serialPieceMap.put(serialNum, piece);
                } else if(!mapPiece.equals(piece)) {
                    resultPair = new ResultAndMessage();
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage("SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER");
                    validationType = ValidationType.Validation;
                    addThisFailure(fails, resultPair, validationType, serialNum, warningsAccepted);
                }
            }
        }
        // pass/fail count
        if(isCompleting && (passCnt + failCnt) < sampleSize) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(true);
            String temp = riSetup.getReqPassFail();
            switch(temp) {
                case "N":
                    validationType = ValidationType.Off;
                    break;
                case "M":
                    validationType = ValidationType.Lookup;
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage("PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE");
                    break;
                case "P":
                    validationType = ValidationType.Validation;
                    resultPair.setIsSuccessful(false);
                    resultPair.setMessage("PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE");
                    break;
                default:
                    validationType = ValidationType.Off;
                    break;
            }
            addThisFailure(fails, resultPair, validationType, critCode, warningsAccepted);
        }

        BigDecimal lotQty = !isNull(riRecord.getLotQty()) ? riRecord.getLotQty() : BigDecimal.ZERO;
        Long numberRowsPerPiece = !isNull(critList.get(0).getNumberRowsPerPiece()) ? critList.get(0).getNumberRowsPerPiece() : 1;

        if(!isNull(riRecord.getLotQty()) && BigDecimal.valueOf(passCnt + failCnt).compareTo(lotQty.multiply(new BigDecimal(numberRowsPerPiece))) > 0) {
            validationType = ValidationType.Validation;
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("PASS_FAIL_QTY_GREATER_THAN_LOT_QTY");
            addThisFailure(fails, resultPair, validationType, critCode, warningsAccepted);
        }

        if(passCnt < 0 || failCnt < 0) {
            validationType = ValidationType.Validation;
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("PASS_FAIL_QTY_CANNOT_BE_NEGATIVE");
            addThisFailure(fails, resultPair, validationType, critCode, warningsAccepted);
        }

    }


    private long countRiResultRows(long riResultPk, List<RICriteriaRecordDTO> critList) {
        long count = 0;
        for(RICriteriaRecordDTO rec : critList) {
            if(rec.getRiResultPk() == riResultPk) {
                count++;
            }
        }
        return count;
    }

    public RICriteriaListResponseDTO saveRiCriteriaList(RIInspectSaveRequestDTO req) throws Exception {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        RiSetup riSetup = riSetupDAO.getSiConfig(req.getBusinessUnit());
        RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getRisn(), null);

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<RICriteriaRecordDTO> result = req.getRiCriteriaRecords();
        response.setRiCriteriaRecords(result);
        List<RICriteriaRecordDTO> data = req.getRiCriteriaRecords();

        Set<String> processed = new HashSet<>();

        // process list, criteria at a time, generally just one
        RICriteriaRecordDTO first = ((data == null || data.isEmpty()) ? null : data.get(0));

        List<Long> milStdCritieriaPKList = new ArrayList();
        List<Long> milStdSourceCriteriaPKList = new ArrayList();
        List<MilStdCriteriaDTO> milStdCriteriaList = new ArrayList();
        List<String> failedCritList = new ArrayList();
        Map<String, String[]> fails = new HashMap();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);

            while(first != null) {
                first = null;
                Boolean preExistingFailure = false;
                List<RICriteriaRecordDTO> critData = new ArrayList<>();
                List<RICriteriaRecordDTO> validationData = new ArrayList<>();
                // find unprocessed and pull the set for the next unprocessed
                for(RICriteriaRecordDTO item : data) {
                    if (processed.contains(item.getCritCode() + ":" + item.getCritSn())) {
                        continue;
                    }

                    first = (first == null ? item : first);

                    if (StringUtils.equals(first.getCritCode(), item.getCritCode()) && StringUtils.equals(first.getOriginatingBusinessUnit(), item.getOriginatingBusinessUnit()) && TipUtils.longEqual(first.getCritSn(), item.getCritSn())) {
                        critData.add(item);
                        if (!"X".equals(item.getCritType())) {
                            validationData.add(item);
                        }
                    }
                }
                if(first == null) {
                    break;
                }

                String message = "";

                processed.add(first.getCritCode() + ":" + first.getCritSn());

                if(!"X".equals(first.getCritType()) && !req.isDisableValidation()) {
                    validateCriteriaList(validationData, buList, riSetup, riRecord, req.getUserAcceptedWarnings(), fails, false);
                    String tempMessage = "";
                    if(fails.size() > 0) {
                        tempMessage = new ObjectMapper().writeValueAsString(fails);
                    }

                    if(StringUtils.isNotEmpty(tempMessage.trim())) {
                        response.setMessage(tempMessage);
                        return response;
                    }
                }

                // validate list

                // save rows
                long riResultPk = first.getRiResultPk();
                if(riResultPk == 0) {
                    for(RICriteriaRecordDTO rec : critData) {
                        if(rec.getRiResultPk() > 0) {
                            riResultPk = rec.getRiResultPk();
                            first = rec;
                            break;
                        }
                    }
                }
                RiResult riResult = null;
                RiSrcResult riSrcResult = null;
                ReceiverResult receiverResult;

                if ("S".equals(riRecord.getInspOrigin())) {
                    receiverResult = new RiSrcResult();
                } else {
                    receiverResult = new RiResult();
                }
                boolean resultUpdated = false;
                if(riResultPk > 0) {
                    if ("S".equals(req.getInspOrigin())) {
                        riSrcResult = riResultDAO.getRiSrcResult(riResultPk);
                        copyProperties(riSrcResult, receiverResult);
                    } else {
                        riResult = riResultDAO.getRiResult(riResultPk);
                        copyProperties(riResult, receiverResult);
                    }
                    preExistingFailure = receiverResult.getFailQty() != null && receiverResult.getFailQty().compareTo(BigDecimal.ZERO) > 0;
                } else {
                    receiverResult.setBusinessUnit(req.getBusinessUnit());
                    receiverResult.setRevision(0L);
                    receiverResult.setCritCode(first.getCritCode());
                    receiverResult.setCritRev(!isNull(first.getCritRev()) ? first.getCritRev() : 0L);
                    receiverResult.setCritSn(!isNull(first.getCritSn()) ? first.getCritSn() : 0L);
                    receiverResult.setFaiComplete(first.getFaiComplete());
                    receiverResult.setInstAttachmentGrp(0L);
                    receiverResult.setIntCritType("N");
                    receiverResult.setOriginatingBusinessUnit(first.getOriginatingBusinessUnit());
                    receiverResult.setResultAttachmentGrp(0L);
                    resultUpdated = true;
                }
                if(StringUtils.isEmpty(receiverResult.getOperationStatus())) {
                    if(StringUtils.isNotEmpty(first.getOperationStatus())) {
                        receiverResult.setOperationStatus(first.getOperationStatus());
                        resultUpdated = true;
                    } else if(StringUtils.isNotEmpty(riSetup.getDfltCritStatus())) {
                        // set default
                        receiverResult.setOperationStatus(riSetup.getDfltCritStatus());
                        resultUpdated = true;
                    }
                } else if(StringUtils.isNotEmpty(first.getOperationStatus()) && !receiverResult.getOperationStatus().equals(first.getOperationStatus())) {
                    receiverResult.setOperationStatus(first.getOperationStatus());
                    resultUpdated = true;
                }

                if(first.getFailQty() != null) {
                    if(receiverResult.getFailQty() == null) {
                        receiverResult.setFailQty(first.getFailQty());
                        resultUpdated = true;
                    } else if(receiverResult.getFailQty().compareTo(first.getFailQty()) != 0) {
                        receiverResult.setFailQty(first.getFailQty());
                        resultUpdated = true;
                    }
                }
                if(first.getPassQty() != null) {
                    if(receiverResult.getPassQty() == null) {
                        receiverResult.setPassQty(first.getPassQty());
                        resultUpdated = true;
                    } else if(receiverResult.getPassQty().compareTo(first.getPassQty()) != 0) {
                        receiverResult.setPassQty(first.getPassQty());
                        resultUpdated = true;
                    }
                }
                if (StringUtils.isEmpty(receiverResult.getFaiComplete())) {
                    receiverResult.setFaiComplete(first.getFaiComplete());
                    resultUpdated = true;
                } else if (!StringUtils.equals(receiverResult.getFaiComplete(), first.getFaiComplete())) {
                    receiverResult.setFaiComplete(first.getFaiComplete());
                    resultUpdated = true;
                }
                if (StringUtils.isEmpty(receiverResult.getOperationStatus())) {
                    receiverResult.setOperationStatus(first.getOperationStatus());
                    resultUpdated = true;
                } else if (!StringUtils.equals(receiverResult.getOperationStatus(), first.getOperationStatus())) {
                    receiverResult.setOperationStatus(first.getOperationStatus());
                    resultUpdated = true;
                }
                if (StringUtils.isEmpty(receiverResult.getDefectCode())) {
                    receiverResult.setDefectCode(first.getDefectCode());
                    resultUpdated = true;
                } else if (!StringUtils.equals(receiverResult.getDefectCode(), first.getDefectCode())) {
                    receiverResult.setDefectCode(first.getDefectCode());
                    resultUpdated = true;
                }
                if(first.getResultAttachmentGrp() > 0) {
                    if(receiverResult.getResultAttachmentGrp() == 0) {
                        receiverResult.setResultAttachmentGrp(first.getResultAttachmentGrp());
                        resultUpdated = true;
                    } else if(first.getResultAttachmentGrp() != receiverResult.getResultAttachmentGrp()) {
                        receiverResult.setResultAttachmentGrp(first.getResultAttachmentGrp());
                        resultUpdated = true;
                    }
                } else if(first.getResultAttachmentGrp() != receiverResult.getResultAttachmentGrp()) {
                    receiverResult.setResultAttachmentGrp(first.getResultAttachmentGrp());
                    resultUpdated = true;
                }

                if(first.getInstAttachmentGrp() > 0) {
                    if(receiverResult.getInstAttachmentGrp() == 0 || first.getInstAttachmentGrp() != receiverResult.getInstAttachmentGrp() ) {
                        receiverResult.setInstAttachmentGrp(first.getInstAttachmentGrp());
                        resultUpdated = true;
                    }
                } else if(first.getInstAttachmentGrp() != receiverResult.getInstAttachmentGrp()) {
                    receiverResult.setInstAttachmentGrp(first.getInstAttachmentGrp());
                    resultUpdated = true;
                }

                if(!isNull(first.getChildNcsn()) && first.getChildNcsn().compareTo(BigDecimal.ZERO) != 0) {
                    if(isNull(receiverResult.getChildNcsn()) || receiverResult.getChildNcsn() == 0) {
                        receiverResult.setChildNcsn(first.getChildNcsn().longValue());
                        resultUpdated = true;
                    } else if(first.getChildNcsn().compareTo(new BigDecimal(receiverResult.getChildNcsn())) != 0) {
                        receiverResult.setChildNcsn(first.getChildNcsn().longValue());
                        resultUpdated = true;
                    }
                }

                boolean changed = false;
                if(first.getResultText() == null) {
                    first.setResultText("");
                }
                long riResultMtsn = (receiverResult.getResultMtsn() == null ? 0 : receiverResult.getResultMtsn());
                if(riResultMtsn > 0) {
                    // compare to see if changed

                    MemoTextIntfc memo = memosDAO.getMemoText(session, receiverResult.getBusinessUnit(), "RI", "A", riResultMtsn, false);
                    // compare length
                    if(memo.getMemoText() != null && memo.getMemoText().length() == first.getResultText().length()) {
                        Reader read = memo.getMemoText().getCharacterStream();
                        int memoChar;
                        StringReader sr = new StringReader(first.getResultText());
                        int strChar;

                        while(((memoChar = read.read()) != -1) && ((strChar = sr.read()) != -1)) {
                            if(memoChar != strChar) {
                                // different character, so changed
                                changed = true;
                                read.close();
                                sr.close();
                                break;
                            }
                        }
                    } else {
                        // different length, so changed
                        changed = true;
                    }
                } else {
                    // no existing, so changed
                    changed = true;
                }
                if(changed) {
                    long newResultMtsn = memosDAO.updateMemo(session, "RI", first.getResultText(), req.getBusinessUnit(), riResultMtsn);
                    receiverResult.setResultMtsn(newResultMtsn);
                    resultUpdated = true;
                }

                if (!isNullorEmpty(first.getCharDimensionProperties()) &&
                        !first.getCharDimensionProperties().equals(receiverResult.getCharDimensionProperties())) {
                    receiverResult.setCharDimensionProperties(first.getCharDimensionProperties());
                    resultUpdated = true;
                }

                String who = userInfo.getLoginId();
                Date now = dateUtils.getCurrentUTCDate();
                long criteriaPk = 0;
                if(resultUpdated) {
                    receiverResult.setLoginId(who);
                    receiverResult.setRevisionDate(now);
                    if ("1916".equals(receiverResult.getPlanCode()) && "V".equals(first.getMeasurementType())) {
                        if (!isNull(receiverResult.getFailQty()) && receiverResult.getFailQty().compareTo(BigDecimal.ZERO) > 0) {
                            if (!(failedCritList.size() > 0 && failedCritList.contains(receiverResult.getCritCode()))) {
                                failedCritList.add(receiverResult.getCritCode());
                            }
                            receiverResult.setCritIs100PctRequired("T");
                        } else {
                            receiverResult.setCritIs100PctRequired("F");
                        }
                    }
                    if ("S".equals(req.getInspOrigin())) {
                        copyProperties(receiverResult, riSrcResult);
                        riSrcResult.setSrcsn(req.getRisn());
                        riResultDAO.saveRiSrcResult(session, riSrcResult);
                        insertRecordOnDmWhere(riRecord, riSrcResult.getCritCode(), riSrcResult.getInstAttachmentGrp(), "Inserted Criteria Instructions");
                        insertRecordOnDmWhere(riRecord, riSrcResult.getCritCode(), riSrcResult.getResultAttachmentGrp(), "Result");
                        criteriaPk = riSrcResult.getRiSrcResultPk();
                    } else {
                        copyProperties(receiverResult, riResult);
                        riResult.setRisn(req.getRisn());
                        riResultDAO.saveRiResult(session, riResult);
                        insertRecordOnDmWhere(riRecord, riResult.getCritCode(), riResult.getInstAttachmentGrp(), "Inserted Criteria Instructions");
                        insertRecordOnDmWhere(riRecord, riResult.getCritCode(), riResult.getResultAttachmentGrp(), "Result");
                        criteriaPk = riResult.getRiResultPk();
                    }



                    if ("1916".equals(receiverResult.getPlanCode()) && "V".equals(first.getMeasurementType()) && !isNull(receiverResult.getPassQty())) {
                        BigDecimal passFailTotal = receiverResult.getPassQty().add(receiverResult.getFailQty());
                        if (receiverResult.getSampleSize().compareTo(passFailTotal) <= 0 &&
                                (("S".equals(req.getInspOrigin()) && !(milStdSourceCriteriaPKList.size() > 0 && milStdSourceCriteriaPKList.contains(criteriaPk))) ||
                                (!"S".equals(req.getInspOrigin()) && !(milStdCritieriaPKList.size() > 0 && milStdCritieriaPKList.contains(criteriaPk))))) {
                            milStdCritieriaPKList.add(criteriaPk);
                            MilStdCriteriaDTO milStdCriteria = new MilStdCriteriaDTO();
                            milStdCriteria.setCriteriaPk(criteriaPk);
                            milStdCriteria.setSpecMax(first.getSpecMax());
                            milStdCriteria.setSpecMin(first.getSpecMin());
                            milStdCriteria.setToleranceType(first.getToleranceType());
                            milStdCriteria.setPreExistingFailure(preExistingFailure);
                            milStdCriteriaList.add(milStdCriteria);
                        }
                    }

                    if ( !userInfo.isSamlUser()  &&  (!"S".equals(req.getInspOrigin())) && (first.isHasBeenOverridden())) {
                            long overrideMtsn = memosDAO.updateMemo(session, "RI", first.getOverrideComments(), req.getBusinessUnit(), 0);
                            GSkillLevelOverride skillOverride = new GSkillLevelOverride("RI_RESULT", riResult.getRiResultPk(), riResult.getRevision(), overrideMtsn, first.getOverrideAttachmentGrp(), first.getWhoApprovedOverride(), who, now, riResult.getBusinessUnit());
                            riResultDAO.saveRiResultSkillOverride(session, skillOverride);
                    }

                }

                for(RICriteriaRecordDTO rec : critData) {
//                    if(!"X".equals(first.getCritType())) {
                        boolean numResChanged = false;
                        long riNumResultPk = rec.getRiNumResultPk();
                        RiNumResult riNumResult;
                        if (riNumResultPk == 0) {
                            riNumResult = new RiNumResult();
                            riNumResult.setRisn(req.getRisn());
                            riNumResult.setRStatus("A");
                            riNumResult.setBusinessUnit(req.getBusinessUnit());
                            riNumResult.setCritCode(rec.getCritCode());
                            riNumResult.setCritSn(!isNull(rec.getCritSn()) ? rec.getCritSn() : 0L);
                            riNumResult.setCritType(rec.getCritType());
                            riNumResult.setPiece(rec.getPiece());
                            riNumResult.setMeasurementType(rec.getMeasurementType());
                            numResChanged = true;
                        } else {
                            riNumResult = riResultDAO.getRiNumResult(riNumResultPk);
                        }

                        if (StringUtils.isEmpty(riNumResult.getAttribute())) {
                            riNumResult.setAttribute(rec.getAttribute());
                            numResChanged = true;
                        } else if (!StringUtils.equals(riNumResult.getAttribute(), rec.getAttribute())) {
                            riNumResult.setAttribute(rec.getAttribute());
                            numResChanged = true;
                        }
                        if ((riNumResult.getMeasure() == null && rec.getMeasure() != null) ||
                                (riNumResult.getMeasure() != null && rec.getMeasure() == null)) {
                            riNumResult.setMeasure(rec.getMeasure());
                            numResChanged = true;
                        } else if (riNumResult.getMeasure() != null && rec.getMeasure() != null &&
                                riNumResult.getMeasure().compareTo(rec.getMeasure()) != 0) {
                            riNumResult.setMeasure(rec.getMeasure());
                            numResChanged = true;
                        }
                        if (StringUtils.isEmpty(riNumResult.getSerialNum())) {
                            riNumResult.setSerialNum(rec.getSerialNum());
                            numResChanged = true;
                        } else if (!StringUtils.equals(riNumResult.getSerialNum(), rec.getSerialNum())) {
                            riNumResult.setSerialNum(rec.getSerialNum());
                            numResChanged = true;
                        }
                        if (StringUtils.isEmpty(riNumResult.getActionCode())) {
                            riNumResult.setActionCode(rec.getActionCode());
                            numResChanged = true;
                        } else if (!StringUtils.equals(riNumResult.getActionCode(), rec.getActionCode())) {
                            riNumResult.setActionCode(rec.getActionCode());
                            numResChanged = true;
                        }
                        if (StringUtils.isEmpty(riNumResult.getFindingCode())) {
                            riNumResult.setFindingCode(rec.getFindingCode());
                            numResChanged = true;
                        } else if (!StringUtils.equals(riNumResult.getFindingCode(), rec.getFindingCode())) {
                            riNumResult.setFindingCode(rec.getFindingCode());
                            numResChanged = true;
                        }
                        if (StringUtils.isEmpty(riNumResult.getPiece())) {
                            riNumResult.setPiece(rec.getPiece());
                            numResChanged = true;
                        } else if (!StringUtils.equals(riNumResult.getPiece(), rec.getPiece())) {
                            riNumResult.setPiece(rec.getPiece());
                            numResChanged = true;
                        }

                        if (numResChanged) {
                            riNumResult.setWhoModified(who);
                            riNumResult.setDateModified(now);
                            session.flush();
                            session.clear();
                            riResultDAO.saveRiNumResult(session, riNumResult);
//                        }

                        rec.setRiNumResultPk(riNumResult.getRiNumResultPk());
                        rec.setNumResultSn(riNumResult.getNumResultSn());
                        rec.setNumCritType(riNumResult.getCritType());
                    }

                    rec.setRevisionDate(receiverResult.getRevisionDate());
                    rec.setLoginId(receiverResult.getLoginId());
                    rec.setResultMtsn(receiverResult.getResultMtsn());
                    rec.setResultAttachmentGrp(receiverResult.getResultAttachmentGrp());
                    rec.setCritIs100PctRequired(receiverResult.getCritIs100PctRequired());
                }
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            session.close();
        }

        //calculate MilStd 1916 variables
        session = sessionFactory.openSession();
        tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);

            if (milStdCriteriaList.size() > 0) {
                List<String> criterionFailedCritList = new ArrayList();
                List<String> passedCritList = new ArrayList();

                RiResult riResult = null;
                RiSrcResult riSrcResult = null;
                ReceiverResult receiverResult;

                for (MilStdCriteriaDTO criteriaDTO : milStdCriteriaList) {
                    if ("S".equals(riRecord.getInspOrigin())) {
                        riSrcResult = riResultDAO.getRiSrcResult(criteriaDTO.getCriteriaPk());
                        receiverResult = new RiSrcResult();
                        copyProperties(riSrcResult, receiverResult);
                    } else {
                        riResult = riResultDAO.getRiResult(criteriaDTO.getCriteriaPk());
                        receiverResult = new RiResult();
                        copyProperties(riResult, receiverResult);
                    }
                    List<RiNumResult> milStdNumResultList = riResultDAO.getRiNumResults( session, riRecord.getRisn(), receiverResult.getBusinessUnit(), receiverResult.getCritCode(), receiverResult.getCritSn() );
                    int numMeasurements = 0;
                    BigDecimal sumMeasures = BigDecimal.ZERO;
                    for ( RiNumResult inr : milStdNumResultList ) {
                        if (inr.getMeasure() != null) {
                            numMeasurements++;
                            sumMeasures = sumMeasures.add(inr.getMeasure());
                        }
                    }
                    BigDecimal fXBar = sumMeasures.divide(new BigDecimal(numMeasurements), 6, RoundingMode.HALF_UP);
                    BigDecimal sumSquares = BigDecimal.ZERO;
                    for ( RiNumResult inr : milStdNumResultList ) {
                        if (inr.getMeasure() != null) {
                            sumSquares = sumSquares.add(inr.getMeasure().subtract(fXBar).multiply(inr.getMeasure().subtract(fXBar)));
                        }
                    }
                    int numVarianceMeasurements = numMeasurements;
                    if (numVarianceMeasurements > 1) {
                        numVarianceMeasurements--;
                    }
                    BigDecimal stdDev = SpcService.bigSqrt(sumSquares.divide(new BigDecimal(numVarianceMeasurements), 6,  RoundingMode.HALF_UP)).setScale(6, RoundingMode.HALF_UP);
                    BigDecimal sampleMean = sumMeasures.divide(receiverResult.getSampleSize(),6, RoundingMode.HALF_UP);
                    BigDecimal specMin = criteriaDTO.getSpecMin();
                    BigDecimal specMax = criteriaDTO.getSpecMax();
                    BigDecimal kQualityIndex = BigDecimal.ZERO;
                    BigDecimal fValue = BigDecimal.ZERO;
                    Boolean fValueFailed = false;
                    Boolean kQualityFailed = false;

                    if (stdDev.compareTo(BigDecimal.ZERO) > 0) {
                        String toleranceType = criteriaDTO.getToleranceType();
                        BigDecimal minQualityIndex = BigDecimal.ZERO;
                        if (specMin != null) {
                            minQualityIndex = sampleMean.subtract(specMin).divide(stdDev, 6, RoundingMode.HALF_UP);
                        }
                        BigDecimal maxQualityIndex = BigDecimal.ZERO;
                        if (specMax != null) {
                            maxQualityIndex = specMax.subtract(sampleMean).divide(stdDev, 6, RoundingMode.HALF_UP);
                        }
                        switch ( toleranceType ) {
                            case "N":
                                kQualityIndex = minQualityIndex;
                                kQualityFailed = (!isNull(receiverResult.getkCriterion()) && receiverResult.getkCriterion().compareTo(kQualityIndex) > 0);
                                break;
                            case "X":
                                kQualityIndex = maxQualityIndex;
                                kQualityFailed = (!isNull(receiverResult.getkCriterion()) && receiverResult.getkCriterion().compareTo(kQualityIndex) > 0);
                                break;
                            case "M":
                            case "B":
                            case "U":
                                kQualityIndex = minQualityIndex.min(maxQualityIndex);
                                fValue = stdDev.divide(specMax.subtract(specMin),6, RoundingMode.HALF_UP);
                                fValueFailed = (!isNull(receiverResult.getfCriterion()) && receiverResult.getfCriterion().compareTo(fValue) < 0);
                                kQualityFailed = (!isNull(receiverResult.getkCriterion()) && receiverResult.getkCriterion().compareTo(kQualityIndex) > 0);
                                break;
                            default:
                                break;
                        }
                    }
                    receiverResult.setStddev(stdDev);
                    receiverResult.setkQualityIndex(kQualityIndex.compareTo(BigDecimal.ZERO) > 0 ? kQualityIndex : BigDecimal.ZERO);
                    receiverResult.setfValue(fValue.compareTo(BigDecimal.ZERO) > 0 ? fValue : BigDecimal.ZERO);
                    Boolean fullInspReq = receiverResult.getFailQty().compareTo(BigDecimal.ZERO) > 0 || kQualityFailed || fValueFailed;
                    receiverResult.setCritIs100PctRequired(fullInspReq ? "T" : "F");

                    if ("S".equals(riRecord.getInspOrigin())) {
                        copyProperties(receiverResult, riSrcResult);
                        riResultDAO.saveRiSrcResult(session, riSrcResult);
                    } else {
                        copyProperties(receiverResult, riResult);
                        riResultDAO.saveRiResult(session, riResult);
                    }

                    if (kQualityFailed || fValueFailed) {
                        criterionFailedCritList.add(receiverResult.getCritCode());
                    }

                    if (receiverResult.getFailQty().compareTo(BigDecimal.ZERO) > 0 && !(failedCritList.size() > 0 && failedCritList.contains(receiverResult.getCritCode()))) {
                        failedCritList.add(receiverResult.getCritCode());
                    }

                    if (!fullInspReq && criteriaDTO.getPreExistingFailure()) {
                        passedCritList.add(receiverResult.getCritCode());
                    }

                    for ( RICriteriaRecordDTO inspectionSaveCritDTO : result ) {
                        if (inspectionSaveCritDTO.getRiResultPk() == criteriaDTO.getCriteriaPk()) {
                            copyProperties(receiverResult, inspectionSaveCritDTO);
                        }
                    }
                }
                if (criterionFailedCritList.size() > 0) {
                    response.setCriterionFailedCritList(criterionFailedCritList);
                }
                if (passedCritList.size() > 0) {
                    response.setPassedCritList(passedCritList);
                }
                tx.commit();
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            session.close();
        }
        //
        if (failedCritList.size() > 0) {
            response.setFailedCritList(failedCritList);
        }
        session.close();
        RICriteriaRequestDTO riCriteriaRequestDTO = new RICriteriaRequestDTO();
        riCriteriaRequestDTO.setBusinessUnit(riRecord.getBusinessUnit());
        riCriteriaRequestDTO.setRisn(riRecord.getRisn());
        RICriteriaListResponseDTO riCriteriaListResponseDTO = null;
        try {
            riCriteriaListResponseDTO = receivingInspectionService.getRiCriteriaList(riCriteriaRequestDTO, false);
        } catch (Throwable e) {
            throw new RuntimeException(e);
        }
        if(!isNull(riCriteriaListResponseDTO)){
            response.setRiCriteriaRecords(riCriteriaListResponseDTO.getRiCriteriaRecords());
        }
        return response;
    }

    public void calculateStandardDeviationForRI(List<RICriteriaRecordDTO> criteriaRecords){
        Map<String , List<RICriteriaRecordDTO>> criteriaRecordMap = new HashMap<>();
        for(RICriteriaRecordDTO record : criteriaRecords){
            if( !isNullorEmpty(record.getMeasurementType()) && record.getMeasurementType().equals("V")){
               String criteriaCode = record.getCritCode();
               if(!criteriaRecordMap.containsKey(criteriaCode)){
                   criteriaRecordMap.put(criteriaCode, new ArrayList<>());
               }
               criteriaRecordMap.get(criteriaCode).add(record);
            }
        }

        for(Map.Entry<String, List<RICriteriaRecordDTO>> entry : criteriaRecordMap.entrySet()){
            List<RICriteriaRecordDTO> separateList = entry.getValue();
            List<BigDecimal> measureValues  = new ArrayList<>();
            BigDecimal sumMeasures = BigDecimal.ZERO;
            for(RICriteriaRecordDTO record: separateList){
                if(!isNull(record.getMeasure())){
                    measureValues.add(new BigDecimal(record.getMeasure().toString()));
                    sumMeasures = sumMeasures.add(record.getMeasure());
                }
            }

            if(!measureValues.isEmpty()){
                BigDecimal standardDeviation = commonCodeMaintService.calculateStdDeviation(measureValues);
                for(RICriteriaRecordDTO record: separateList){
                    if(!isNull(record.getMeasure())){
                        record.setStandardDeviation(standardDeviation);
                        calculateFvalueAndKQualityIndexForRI(record, sumMeasures, measureValues.size());
                    }
                }
            }
        }
    }

    public void calculateFvalueAndKQualityIndexForRI(RICriteriaRecordDTO record, BigDecimal sumMeasures, int measureValuesSize){
        if(isNull(record.getStandardDeviation())) return;
        BigDecimal sampleMean = sumMeasures.divide(BigDecimal.valueOf(measureValuesSize),6, RoundingMode.HALF_UP);
        BigDecimal specMin = record.getSpecMin();
        BigDecimal specMax = record.getSpecMax();
        BigDecimal kQualityIndex = BigDecimal.ZERO;
        BigDecimal fValue = BigDecimal.ZERO;
        BigDecimal stdDev = record.getStandardDeviation();

        if (stdDev.compareTo(BigDecimal.ZERO) > 0) {
            String toleranceType = record.getToleranceType();
            BigDecimal minQualityIndex = BigDecimal.ZERO;
            if (specMin != null) {
                minQualityIndex = sampleMean.subtract(specMin).divide(stdDev, 6, RoundingMode.HALF_UP);
            }
            BigDecimal maxQualityIndex = BigDecimal.ZERO;
            if (specMax != null) {
                maxQualityIndex = specMax.subtract(sampleMean).divide(stdDev, 6, RoundingMode.HALF_UP);
            }
            switch ( toleranceType ) {
                case "N":
                    kQualityIndex = minQualityIndex;
                    break;
                case "X":
                    kQualityIndex = maxQualityIndex;
                    break;
                case "M":
                case "B":
                case "U":
                    kQualityIndex = minQualityIndex.min(maxQualityIndex);
                    fValue = stdDev.divide(specMax.subtract(specMin),6, RoundingMode.HALF_UP);
                    break;
                default:
                    break;
            }
        }
        record.setkQualityIndex(kQualityIndex.compareTo(BigDecimal.ZERO) > 0 ? kQualityIndex : BigDecimal.ZERO);
        record.setfValue(fValue.compareTo(BigDecimal.ZERO) > 0 ? fValue : BigDecimal.ZERO);

    }



    public ValidateRiSpecCritRequestDTO validateRiSpecCritList(ValidateRiSpecCritRequestDTO request){
        ValidateRiSpecCritRequestDTO response = new ValidateRiSpecCritRequestDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RiCriteria> riCritList = new ArrayList<>();
        boolean duplicateFound = false;
        if(request.getRiCritList() != null && !(request.getRiCritList().isEmpty()) && !isNullorEmpty(request.getBusinessUnit())){
            for(RiCriteria riCritRecord: request.getRiCritList()){
                List<RiCriteria> critList = riCriteriaDAO.getRiSpecificCriteriaList(riCritRecord.getCritCode(), riCritRecord.getCritDate(), riCritRecord.getDateExpires(), riCritRecord.getPartNumber(), riCritRecord.getPartRevision(), riCritRecord.getSupplier(), riCritRecord.getSiteCode(), riCritRecord.getManufacturer(), riCritRecord.getPoNumber(), riCritRecord.getPoLine(), riCritRecord.getCustomerNumber(), "", "", "", "", buList, riCritRecord.getMachineDataDeviceId());
                if(!isNull(critList) &&  critList.size() > 0){
                    riCritRecord.setError("T");
                    duplicateFound = true;
                }
                else{
                    riCritRecord.setError("F");
                }
                riCritList.add(riCritRecord);
            }
            if(duplicateFound){
                response.setMessage("RI_CRIT_EXIST");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            response.setRiCritList(riCritList);
        }
        return response;
    }

    public SaveMultipleRiSpecCritRequestDTO createMultipleRiCriteriaFromCopyWiz(SaveMultipleRiSpecCritRequestDTO request) throws Exception{
        SaveMultipleRiSpecCritRequestDTO response = new SaveMultipleRiSpecCritRequestDTO();
        List<RiCriteria> riCritList = new ArrayList<>();
        if(request.getRiCritList()!= null && !(request.getRiCritList().isEmpty()) && !isNullorEmpty(request.getBusinessUnit())){
            for(RiCriteria riCritRecord: request.getRiCritList()){
                // copy attachments and memotext
                if(riCritRecord.getAttachmentGrp() != 0) {
                    AttachmentRequestDTO toAttach = new AttachmentRequestDTO("RI", "A", 0, request.getBusinessUnit());
                    AttachmentRequestDTO fromAttach = new AttachmentRequestDTO("RI", "A", riCritRecord.getAttachmentGrp(), riCritRecord.getBusinessUnit());
                    AttachmentCopyRequestDTO copyAttachmentRequest = new AttachmentCopyRequestDTO(fromAttach, toAttach);
                    riCritRecord.setAttachmentGrp(attachmentsService.copyAttachments(copyAttachmentRequest));
                }
                if(riCritRecord.getAttachmentGrpTemplate() != 0) {
                    AttachmentRequestDTO toAttach = new AttachmentRequestDTO("RI", "A", 0, request.getBusinessUnit());
                    AttachmentRequestDTO fromAttach = new AttachmentRequestDTO("RI", "A", riCritRecord.getAttachmentGrpTemplate(), riCritRecord.getBusinessUnit());
                    AttachmentCopyRequestDTO copyAttachmentRequest = new AttachmentCopyRequestDTO(fromAttach, toAttach);
                    riCritRecord.setAttachmentGrpTemplate(attachmentsService.copyAttachments(copyAttachmentRequest));
                }
                if(riCritRecord.getAttachmentGrpViewable() != 0) {
                    AttachmentRequestDTO toAttach = new AttachmentRequestDTO("RI", "A", 0, request.getBusinessUnit());
                    AttachmentRequestDTO fromAttach = new AttachmentRequestDTO("RI", "A", riCritRecord.getAttachmentGrpViewable(), riCritRecord.getBusinessUnit());
                    AttachmentCopyRequestDTO copyAttachmentRequest = new AttachmentCopyRequestDTO(fromAttach, toAttach);
                    riCritRecord.setAttachmentGrpViewable(attachmentsService.copyAttachments(copyAttachmentRequest));
                }
                if(riCritRecord.getInstMtsn() != null && riCritRecord.getInstMtsn() != 0) {
                    riCritRecord.setInstMtsn(memoService.copyMemo("RI", riCritRecord.getInstMtsn(), riCritRecord.getBusinessUnit(), "RI", request.getBusinessUnit()));
                }
                if(riCritRecord.getApprovedBy() != null) {
                    riCritRecord.setDateApproved(utilDAO.getCurrentUTCDate());
                }
                riCritRecord.setRiCriteriaPk(0);
                riCritRecord.setBusinessUnit(request.getBusinessUnit());
                riCritRecord.setCritSn(0L);
                riCritRecord.setCritRev(1L);
                riCritRecord.setIsInstTextRevised("F");
                //riCritRecord.setIsReviewTextRevised("F");
                riCritRecord.setRStatus("A");

                //add SPC criteria
                if (riCritRecord.getSpcCritSn() != null) {
                    createSpcCriteriaViaCopyWiz(riCritRecord);
                }

                riCriteriaDAO.saveUpdateRiSpecCriteria(riCritRecord, true, null);
                riCritList.add(riCritRecord);
            }
            response.setRiCritList(riCritList);
        }
        return response;
    }

    private String getLocalMemoText(String businessUnit, Long notesMtsn) {
        return getLocalMemoText(businessUnit, notesMtsn, null);
    }

    public PoClauseDetailResponseDTO getPoClauseDetailList(PoClauseDetailRequestDTO req) {
        PoClauseDetailResponseDTO response = new PoClauseDetailResponseDTO();
        RiPoLineItem poRecord = receivingDAO.getPoRecord(req.getBusinessUnit(), req.getPoNumber(), req.getReleaseNum(), req.getPoLine());

        response.setPoLineMtsn(poRecord.getPurchNotesMtsn());
        response.setPoLineMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchNotesMtsn()));
        response.setPoLineAttachGrp(poRecord.getAttachmentGrp());

        response.setPoHeaderMtsn(poRecord.getPurchHeaderNotesMtsn());
        response.setPoHeaderMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchHeaderNotesMtsn()));

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<PoClauseDetailDTO> poClauseDetailList = receivingDAO.getPoClauseDetailList(businessUnits, req);
        PoClauseDetailDTO poClauseDetail;
        for(int i = 0; i < poClauseDetailList.size(); i++) {
            poClauseDetail = poClauseDetailList.get(i);
            poClauseDetail.setClauseMemoText(getLocalMemoText(poClauseDetail.getBusinessUnit(), poClauseDetail.getClauseMtsn()));
        }
        response.setPoClauseDetailList(poClauseDetailList);
        receivingDAO.updatePoDetailViewed(req.getBusinessUnit(), req.getRisn());
        return response;
    }

    private void addThisFailure(Map<String, String[]> fails, ResultAndMessage resultPair, ValidationType validationType, String name, List<String> warningsAccepted) {

        boolean fail = !resultPair.isSuccessful;

        if(validationType == ValidationType.Lookup) {
            fail = fail && (isNull(warningsAccepted) || (warningsAccepted != null && !warningsAccepted.contains(name)));
        }

        String[] pair = {validationType.getText(), resultPair.getMessage()};

        if(isNull(name)) {
            name = "unknown";
        }

        if(fail) {
            fails.put(name, pair);
        }
    }

    private Map<String, String[]> validateRiRecord(Session session, RiRecord rec, RiSetup riSetup, List<String> warningsAccepted, boolean isFromNC, boolean isFromInterface) throws Throwable {
        return validateRiRecord(session, rec, riSetup, warningsAccepted, isFromNC, isFromInterface, false);
    }

    private Map<String, String[]> validateRiRecord(Session session, RiRecord rec, RiSetup riSetup, List<String> warningsAccepted, boolean isFromNC, boolean isFromInterface, boolean isFromRiMaint) throws Throwable {


        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();

        String businessUnit = rec.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        ValidationType validationType = ValidationType.Off;

        if(!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiSup())) {
            validationType = ValidationType.fromString(riSetup.getSupplierValidate());
            resultPair = validationService.validateSupplier(session, rec.getSupplier(), businessUnit, validationType);
            addThisFailure(fails, resultPair, validationType, "supplier", warningsAccepted);

            if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                validationType = ValidationType.fromString(riSetup.getSupplierValidate());
                resultPair = validationService.validateSupplierSite(session, rec.getSiteCode(), businessUnit, validationType, rec.getSupplier());
                addThisFailure(fails, resultPair, validationType, "siteCode", warningsAccepted);
            }
        }

        if((!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiMan())) && !isFromRiMaint) {
            validationType = ValidationType.fromString(riSetup.getManufactrValidate());
            resultPair = validationService.validateManufacturer(session, rec.getManufacturer(), buList, validationType);
            addThisFailure(fails, resultPair, validationType, "manufacturer", warningsAccepted);
        }

        if((!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiLoc())) && !isFromRiMaint) {
            validationType = ValidationType.fromString(riSetup.getLocationValidate());
            resultPair = validationService.validateLocation(session, rec.getLocation(), businessUnit, validationType, EnumTypes.MODULE_NAME.RI, "F", null);
            addThisFailure(fails, resultPair, validationType, "location", warningsAccepted);
        }

        if((!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiFac())) && !isFromRiMaint) {
            validationType = ValidationType.fromString(riSetup.getFactoryValidate());
            resultPair = validationService.validateFactory(session, rec.getFactoryCode(), businessUnit, validationType, EnumTypes.MODULE_NAME.RI);
            addThisFailure(fails, resultPair, validationType, "factoryCode", warningsAccepted);
        }

        if((!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiProgram())) && !isFromRiMaint) {
            validationType = ValidationType.fromString(riSetup.getProgramValidate());
            resultPair = validationService.validateProgram(session, rec.getProgramCode(), businessUnit, validationType, "F", null, riSetup.getUseProjectToProgram(), rec.getWdsProject());
            addThisFailure(fails, resultPair, validationType, "programCode", warningsAccepted);
        }

        if(!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiProj())) {
            validationType = ValidationType.fromString(riSetup.getProjectValidate());
            resultPair = validationService.validateProject(session, rec.getWdsProject(), businessUnit, validationType, "F", null);
            addThisFailure(fails, resultPair, validationType, "wdsProject", warningsAccepted);
        }

        if(!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiContract())) {
            validationType = ValidationType.fromString(riSetup.getContractValidate());
            resultPair = validationService.validateContract(session, rec.getContract(), businessUnit, buList, validationType);
            addThisFailure(fails, resultPair, validationType, "contract", warningsAccepted);
        }

        if(!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiPoNumber())) {
            validationType = ValidationType.fromString(riSetup.getPoNumberValidate());
            String usePoLine = ((rec.getIitype() == null) || ("O".equals(rec.getIitype()) && "F".equals(riSetup.getReqPoLineNumSi()))) ? "F" : "T";
            resultPair = validationService.validatePO(session, rec.getPoNumber(), rec.getLineNumber(), rec.getReleaseNum(), businessUnit, usePoLine, validationType, isFromInterface);
            addThisFailure(fails, resultPair, validationType, "poNumber", warningsAccepted);
        }

        if(!"O".equals(rec.getIitype()) || "T".equals(riSetup.getAppliesToSiPartFamily())) {
            validationType = ValidationType.fromString(riSetup.getPartFamilyValidate());
            resultPair = validationService.validatePartFamily(session, rec.getPartFamily(), buList, validationType);
            addThisFailure(fails, resultPair, validationType, "partFamily", warningsAccepted);
        }

        if(!"O".equals(rec.getIitype())) {
            validationType = ValidationType.fromString(riSetup.getWarehouseValidate());
            resultPair = validationService.validateWarehouse(session, rec.getWarehouse(), buList, validationType);
            addThisFailure(fails, resultPair, validationType, "warehouse", warningsAccepted);
        }

        if (isEligibleForValidation(rec, riSetup.getAppliesToSiPartCritCode())) {
            validationType = ValidationType.fromString(riSetup.getPartCritCodeValidate());
            resultPair = validationService.validatePartCriticality(rec.getPartCriticalityCode(), businessUnit, validationType);
            addThisFailure(fails, resultPair, validationType, "partCriticalityCode", warningsAccepted);
        }


        if (isEligibleForValidation(rec, riSetup.getAppliesToSiPartGroup())) {
            validationType = ValidationType.fromString(riSetup.getPartGroupValidate());
            resultPair = validationService.validatePartGroup(rec.getPartGroup(), buList, validationType);
            addThisFailure(fails, resultPair, validationType,"partGroup", warningsAccepted);
        }



        if(StringUtils.isNotEmpty(rec.getPartRevision()) && !"T".equals(riSetup.getIgnorePartRev())) {

            validationType = validationService.convertNMPtoValidationType(riSetup.getCheckPartRev());

            resultPair = validationService.validatePartRev(session, rec.getPartNumber(), rec.getPartRevision(), buList, validationType);

            if(isFromNC && !isNullorEmpty(resultPair.getMessage())){
                String message = resultPair.getMessage();
                if("NO_CURRENT_PART_REVISION_IS_AVAILABLE_CONTINUE".equals(message)){
                    resultPair.setMessage("NO_CURRENT_PART_REVISION_IS_AVAILABLE_CONTINUE_RI_COMPLETE");
                } else if ("NO_CURRENT_PART_REVISION_IS_AVAILABLE".equals(message)){
                    resultPair.setMessage("NO_CURRENT_PART_REVISION_IS_AVAILABLE_RI_COMPLETE");
                } else if ("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION_CONTINUE".equals(message)){
                    resultPair.setMessage("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION_CONTINUE_RI_COMPLETE");
                } else if ("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION".equals(message) ){
                    resultPair.setMessage("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION_RI_COMPLETE");
                }
            }
            addThisFailure(fails, resultPair, validationType, "partRevision", warningsAccepted);
        }

        return fails;

    }

    private RIIdentificationRecordDTO saveRiIdentificationRecord(Session session, RIIdentificationRecordDTO dto, boolean isNew) throws Throwable {
        RIIdentificationRecordDTO response = new RIIdentificationRecordDTO();

        RiRecord dtoRec = dto.getRiRecord();

        RiSetup riSetup = riSetupDAO.getSiConfig(session, dtoRec.getBusinessUnit());

        RiRecord riRecord;
        if(isNew) {
            riRecord = new RiRecord();
            riRecord.setReceiverNum(dtoRec.getReceiverNum());
            RiRecord oldRecord = receivingDAO.getRiRecord(dtoRec.getBusinessUnit(), 0, riRecord.getReceiverNum());
            if(!isNull(oldRecord)){
                response.setMessage("DUPLICATE_INSPECTION_RECORD");
                return response;
            }
        } else {
            RiRecord origRiRecord = receivingDAO.getRiRecord(session, dtoRec.getBusinessUnit(), dtoRec.getRisn(), null);
            riRecord = new RiRecord();
            copyProperties(origRiRecord, riRecord);
            session.evict(origRiRecord);
        }

        boolean partNumberChanged = !isNew
                && ((isNullorEmpty(riRecord.getPartNumber()) && !isNullorEmpty(dtoRec.getPartNumber()))
                    || (!isNullorEmpty(riRecord.getPartNumber())
                        && !isNullorEmpty(dtoRec.getPartNumber())
                        && !riRecord.getPartNumber().equals(dtoRec.getPartNumber())));

        List<String> ignore = new ArrayList<>();
        ignore.add("riRecordPk");
        ignore.add("risn");
        ignore.add("receiverNum");
        ignore.add("revision");
        String[] ignoreArray = new String[ignore.size()];
        ignoreArray = ignore.toArray(ignoreArray);

        copyProperties(dtoRec, riRecord, ignoreArray);
        if ("T".equals(riSetup.getIgnorePartRev())) {
            riRecord.setPartRevision(riSetup.getSubstPartRev());
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(riRecord.getBusinessUnit());

        if("T".equals(dtoRec.getIsTextRevised())) {
            riRecord.setAuditCommentsMtsn(memoService.saveMemoHtml("RI", dtoRec.getBusinessUnit(), dto.getAuditCommentsText(), dtoRec.getAuditCommentsMtsn()));
        }

//        if(riRecord.getLotQty().compareTo(BigDecimal.ONE) < 0) {
//            response.setMessage("LOT_QUANTITY_CANNOT_BE_ZERO");
//            return response;

            //njp: 1/29/19 - From maintenance perspective this validation is not true hence removed
//        } else if(riRecord.getLotQty().compareTo(riRecord.getQtyOpen().add(riRecord.getQtyAccepted()).add(riRecord.getQtyRejected()).add(riRecord.getQtyScrap()).add(riRecord.getQtyMrb()).add(riRecord.getQtyDestroyed())) != 0) {
//            response.setMessage("SUM_OF_QUANTITIES_MUST_EQUAL_LOT_QUANTITY");
//            return response;
//        }
        if(isNullorEmpty(riRecord.getReceiverNum()) || "".equals(riRecord.getReceiverNum().trim())) {
            response.setMessage("PLEASE_ENTER_A_RECEIVER_NUMBER");
            return response;
        }

        if("R".equals(riRecord.getInspOrigin()) || "S".equals(riRecord.getInspOrigin())) {
            GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), businessUnitList);
            if(isNull(itemMaster)) {
                response.setMessage("ENTER_VALID_PART_NUMBER");
                return response;
            }
        }

        if(isNullorEmpty(riRecord.getSupplier()) || "".equals(riRecord.getSupplier().trim())) {
            response.setMessage("SUPPLIER_CAN_NOT_BE_LEFT_BLANK");
            return response;
        }

        if("R".equals(riRecord.getInspOrigin())) {
            if(isNull(riRecord.getDateRec())) {
                response.setMessage("PLEASE_ENTER_A_DATE_RECEIVED_BEFORE_CONTINUING");
                return response;
            }
        }

        if (riRecord.getLotQty().equals(BigDecimal.ZERO)) {
            response.setMessage("RI_LOT_QTY_GREATER_THAN_ZERO");
            return response;
        }

        String message = "";
        if (!dto.isValidationNotRequired()) {
            Map<String, String[]> fails = validateRiRecord(session, riRecord, riSetup, dto.getUserAcceptedWarnings(), false, false, dto.isFromRiMaint());
            if(fails.size() > 0) {
                String tempMessage = new ObjectMapper().writeValueAsString(fails);
                message = tempMessage.trim();
            }
        }

        if(message.length() == 0) {
            riRecord.setWhoModified(userInfo.getLoginId());
            if(isNew) {
                riRecord.setDateCreated(utilDAO.getCurrentUTCDate());
            }
            if("T".equals(riRecord.getFromHost())  && !"D365".equals(riRecord.getHostMrpType())) {
                riRecord.setHostInspId(riRecord.getHostInspId() == null ? 1L : riRecord.getHostInspId() + 1);
            }
            //TWJ-5875 auto complete on save if no inspection is required.
            if ("F".equals(riRecord.getInspRequired()) && "W".equals(riRecord.getInspStatus())) {
                BigDecimal qtyAccepted = isNull(riRecord.getLotQty()) ? null : riRecord.getLotQty().subtract(
                        isNull(riRecord.getQtyRejected()) ? BigDecimal.ZERO : riRecord.getQtyRejected()).subtract(
                        isNull(riRecord.getQtyDestroyed()) ? BigDecimal.ZERO : riRecord.getQtyDestroyed()).subtract(
                        isNull(riRecord.getQtyMrb()) ? BigDecimal.ZERO : riRecord.getQtyMrb()).subtract(
                        isNull(riRecord.getQtyScrap()) ? BigDecimal.ZERO : riRecord.getQtyScrap());
                riRecord.setQtyAccepted(qtyAccepted);
                riRecord.setQtyOpen(BigDecimal.ZERO);
                riRecord.setInspStatus("C");
                riRecord.setInspBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                riRecord.setDateInsp(dateUtils.getDateTime());
                if (isNull(riRecord.getDateCompleted())) {
                    riRecord.setDateCompleted(dateUtils.getDateTime());
                }
            }

            if (!StringHelper.isNullorEmpty(dto.getEditClosedComment())) {
                long mtsn = memoService.saveMemo("RI", dto.getRiRecord().getBusinessUnit(), dto.getEditClosedComment(), riRecord.getEditReversalMtsn());
                riRecord.setEditReversalMtsn(mtsn);
            }

            receivingDAO.saveRiRecord(session, riRecord);
            if(isNew){
                SrReceiver newSrRecRecord = new SrReceiver();
                newSrRecRecord.setReceiverNum(riRecord.getReceiverNum());
                newSrRecRecord.setSrReceiverPk(0);
                newSrRecRecord.setSrReceiverId(0);
                newSrRecRecord.setBusinessUnit(riRecord.getBusinessUnit());
                newSrRecRecord.setLotQty(riRecord.getLotQty());
                newSrRecRecord.setScheduleDate(utilDAO.getCurrentUTCDate());
                newSrRecRecord.setDateOrgPromised(utilDAO.getCurrentUTCDate());
                newSrRecRecord.setRStatus("A");
                srReceiverDAO.updateSaveSrReceiver(newSrRecRecord, true);
            } else if(partNumberChanged) {
                flowPartNumberCustomDataValueToRiRecord(riRecord);
            }
            RIIdentificationRequestDTO req = new RIIdentificationRequestDTO();
            req.setBusinessUnit(riRecord.getBusinessUnit());
            req.setRisn(riRecord.getRisn());
            response = getRiIdentificationRecord(req);
        } else {

            response.setMessage(message);

        }

        return response;
    }

    private void insertToolUsageForRI(RiRecord riRecord, RiResultSaveRequestDTO dto) throws Throwable {
        RecordToolUsageRequestDTO reqtool = new RecordToolUsageRequestDTO();
        reqtool.setModuleSn(dto.getRisn());
        reqtool.setWhoModified(userInfo.getLoginId());
        reqtool.setBusinessUnit(dto.getBusinessUnit());
        reqtool.setWorkOrder(riRecord.getWorkOrder());
        reqtool.setPartNumber(riRecord.getPartNumber());
        reqtool.setFactoryCode(riRecord.getFactoryCode());
        reqtool.setLocationCode(riRecord.getLocation());
        reqtool.setProgramCode(riRecord.getProgramCode());
        reqtool.setProject(riRecord.getWdsProject());
        reqtool.setStepOrder(riRecord.getStepOrder());
        reqtool.setStepOrderSub(riRecord.getStepOrder());
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(dto.getBusinessUnit());
        GProject contract = projectDAO.getContractByProject(riRecord.getWdsProject(), businessUnits);
        if (!isNull(contract)) {
            reqtool.setContract(contract.getContract());
        }

        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(userInfo.getLoginId(), dto.getBusinessUnit());
        if (!isNull(acIdsBum)) {
            reqtool.setDeptNumber(acIdsBum.getDeptNum());
        }

        toolUsageService.updateToolUsageRI(reqtool);
    }

    public void flowPartNumberCustomDataValueToRiRecord(RiRecord riRecord) throws Exception {
        List<NcCustomElementDataDTO> customElementsDataToSave = new ArrayList<>();
        List<CustomElementDTO> customElements = getReceiverCustomElements(riRecord.getBusinessUnit());
        List<ImCustomData> itemMasterFlowableCustomDataList = new ArrayList<>();
        List<Long> flowableItemMasterElementIds = new ArrayList<>();
        if(riRecord.getPartNumber() != null) {
            ItemMasterRequestDTO itemMasterInfoReqDto = new ItemMasterRequestDTO();
            itemMasterInfoReqDto.setPartNumber(riRecord.getPartNumber());
            itemMasterInfoReqDto.setBusinessUnit(riRecord.getBusinessUnit());
            itemMasterInfoReqDto.setFetchFlowableCustomElements(true);
            ItemMasterResponseDTO itemMasterInfo = itemMasterService.getItemMaster(itemMasterInfoReqDto);
            if(itemMasterInfo != null && itemMasterInfo.getFlowableCustomElements() != null) {
                itemMasterFlowableCustomDataList.addAll(itemMasterInfo.getFlowableCustomElements());
            }
            flowableItemMasterElementIds = itemMasterFlowableCustomDataList.stream().map(record -> record.getElementId()).collect(Collectors.toList());
        }
        for(CustomElementDTO element : customElements) {
            if (flowableItemMasterElementIds.contains(element.getElementId())) {
                ImCustomData imCustomData = itemMasterFlowableCustomDataList.stream().filter(record -> record.getElementId() == element.getElementId()).findFirst().orElse(new ImCustomData());
                customElementsDataToSave.add(customDataCaptureService.flowItemMasterElementValueToModuleRecord(element, imCustomData, "RI"));
            }
        }
        if(!customElementsDataToSave.isEmpty()) {
            saveOrUpdateRiCustomData(customElementsDataToSave, riRecord, "receivingInspection", userInfo.getLoginId());
        }
    }

    @Transactional
    public BaseDTO deleteOrReactivateRiRecord(RiRecordDeleteRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        RiRecord record = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        if(!isNull(record)) {
            record.setRStatus(req.getrStatus());
            receivingDAO.saveRiRecord(session, record);
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }
        return response;
    }

    @Transactional
    public RIIdentificationRecordDTO createRiIdentificationRecord(RIIdentificationRecordDTO req) throws Throwable {
        Session session = sessionFactory.getCurrentSession();
        //TODO
        // confirm defaults, etc.
        return saveRiIdentificationRecord(session, req, true);
    }

    @Transactional
    public RIIdentificationRecordDTO updateRiIdentificationRecord(RIIdentificationRecordDTO req) throws Throwable {
        Session session = sessionFactory.getCurrentSession();

        return saveRiIdentificationRecord(session, req, false);
    }
    
    @Transactional

    private void setRiSetupDefaults(RiSetup riSetup) throws Exception {
        if(StringUtils.isEmpty(riSetup.getAlwPfEdAftMeas())) {
            riSetup.setAlwPfEdAftMeas("P");
        }
        if(StringUtils.isEmpty(riSetup.getApprovalGroup())) {
            riSetup.setApprovalGroup("");
        }
        if(StringUtils.isEmpty(riSetup.getAutoSampKeyRel())) {
            riSetup.setAutoSampKeyRel("S");
        }
        if(riSetup.getClauseGrpOrd() == null) {
            riSetup.setClauseGrpOrd(Long.valueOf(1));
        }
        if(riSetup.getCommentsMtsn() == null) {
            riSetup.setCommentsMtsn(Long.valueOf(0));
        }
        if(riSetup.getCommGrpOrd() == null) {
            riSetup.setCommGrpOrd(Long.valueOf(1));
        }
        if(StringUtils.isEmpty(riSetup.getDefUnits())) {
            riSetup.setDefUnits("EA");
        }
        if(StringUtils.isEmpty(riSetup.getDfltCritStatus())) {
            riSetup.setDfltCritStatus("COMP");
        }
        if(StringUtils.isEmpty(riSetup.getDfltKeyRelVal())) {
            riSetup.setDfltKeyRelVal("N/A");
        }
        if(StringUtils.isEmpty(riSetup.getDispRiNcBthHst())) {
            riSetup.setDispRiNcBthHst("B");
        }
        if(StringUtils.isEmpty(riSetup.getFirstRcptKeyRel())) {
            riSetup.setFirstRcptKeyRel("S");
        }
        if(StringUtils.isEmpty(riSetup.getGageValidate())) {
            riSetup.setGageValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getInspTypeDflt())) {
            riSetup.setInspTypeDflt("L");
        }
        if(StringUtils.isEmpty(riSetup.getLastShortValueUsed())) {
            riSetup.setLastShortValueUsed("AAAAA");
        }
        if(StringUtils.isEmpty(riSetup.getLocationValidate())) {
            riSetup.setLocationValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getManufactrValidate())) {
            riSetup.setManufactrValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getNoCritCmnt1())) {
            riSetup.setNoCritCmnt1("Comment");
        }
        if(riSetup.getPageFooterMtsn() == null) {
            riSetup.setPageFooterMtsn(Long.valueOf(0));
        }
        if(riSetup.getPageHeaderMtsn() == null) {
            riSetup.setPageHeaderMtsn(Long.valueOf(0));
        }
        if(riSetup.getPgrpGrpOrd() == null) {
            riSetup.setPgrpGrpOrd(Long.valueOf(1));
        }
        if(StringUtils.isEmpty(riSetup.getProjectValidate())) {
            riSetup.setProjectValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getRecOrPartPrior())) {
            riSetup.setRecOrPartPrior("R");
        }
        if(StringUtils.isEmpty(riSetup.getReqPassFail())) {
            riSetup.setReqPassFail("M");
        }
        if(StringUtils.isEmpty(riSetup.getReqResultText())) {
            riSetup.setReqResultText("N");
        }
        if(StringUtils.isEmpty(riSetup.getRevisedBy())) {
            riSetup.setRevisedBy("System");
        }
        if(riSetup.getRevisionDate() == null) {
            riSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        }
        if(StringUtils.isEmpty(riSetup.getSampMthdDflt())) {
            riSetup.setSampMthdDflt("%");
        }
        if(StringUtils.isEmpty(riSetup.getSkipLotKeyRel())) {
            riSetup.setSkipLotKeyRel("S");
        }
        if(StringUtils.isEmpty(riSetup.getSkipLotMrb())) {
            riSetup.setSkipLotMrb("F");
        }
        if(StringUtils.isEmpty(riSetup.getSkipLotReject())) {
            riSetup.setSkipLotReject("F");
        }
        if(StringUtils.isEmpty(riSetup.getSkipLotScrap())) {
            riSetup.setSkipLotScrap("F");
        }
        if(riSetup.getSpecGrpOrd() == null) {
            riSetup.setSpecGrpOrd(Long.valueOf(1));
        }
        if(isNullorEmpty(riSetup.getSubstPartRev())) {
            riSetup.setSubstPartRev("N/A");
        }
        if(StringUtils.isEmpty(riSetup.getSupplierValidate())) {
            riSetup.setSupplierValidate("O");
        }
        if(riSetup.getZ14NumStopSamp() == 0) {
            riSetup.setZ14NumStopSamp(10);
        }
        if(riSetup.getNumBadRiStopSampOverride() == 0) {
            riSetup.setNumBadRiStopSampOverride(1);
        }
        if(riSetup.getNumGoodRiSampOverride() == 0) {
            riSetup.setNumGoodRiSampOverride(30);
        }
        if(riSetup.getNumNcStopSampOverride() == 0) {
            riSetup.setNumNcStopSampOverride(1);
        }

        if (StringUtils.isEmpty(riSetup.getLockPartCritCodeFld())) {
            riSetup.setLockPartCritCodeFld("F");
        }

        if (StringUtils.isEmpty(riSetup.getPartCritCodeValidate())) {
            riSetup.setPartCritCodeValidate("O");
        }

        if (StringUtils.isEmpty(riSetup.getAppliesToSiPartCritCode())) {
            riSetup.setAppliesToSiPartCritCode("F");
        }

        if (StringUtils.isEmpty(riSetup.getLockPartGroupFld())) {
            riSetup.setLockPartGroupFld("F");
        }

        if (StringUtils.isEmpty(riSetup.getAppliesToSiPartGroup())) {
            riSetup.setAppliesToSiPartGroup("F");
        }


    }

    private void setRiSetupRequired(RiSetup riSetup) {
        if(StringUtils.isEmpty(riSetup.getActivateFaiRslt())) {
            riSetup.setActivateFaiRslt("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivateFirstArticle())) {
            riSetup.setActivateFirstArticle("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivatePlanningCheck())) {
            riSetup.setActivatePlanningCheck("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivatePurchDetail())) {
            riSetup.setActivatePurchDetail("D");
        }
        if(StringUtils.isEmpty(riSetup.getActivatePurchOutbound())) {
            riSetup.setActivatePurchOutbound("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivateSamplingOverride())) {
            riSetup.setActivateSamplingOverride("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivateSrcInsp())) {
            riSetup.setActivateSrcInsp("F");
        }
        if(StringUtils.isEmpty(riSetup.getActivateTimeTrac())) {
            riSetup.setActivateTimeTrac("T");
        }
        if(StringUtils.isEmpty(riSetup.getAddPageFooter())) {
            riSetup.setAddPageFooter("F");
        }
        if(StringUtils.isEmpty(riSetup.getAddPageHeader())) {
            riSetup.setAddPageHeader("F");
        }
        if(StringUtils.isEmpty(riSetup.getAllowAllNcSamp())) {
            riSetup.setAllowAllNcSamp("F");
        }
        if(StringUtils.isEmpty(riSetup.getAllowAutoGenTraceCode())) {
            riSetup.setAllowAutoGenTraceCode("F");
        }
        if(StringUtils.isEmpty(riSetup.getAllowDefectCode())) {
            riSetup.setAllowDefectCode("T");
        }
        if(StringUtils.isEmpty(riSetup.getAllowLblPrintingStarted())) {
            riSetup.setAllowLblPrintingStarted("F");
        }
        if(StringUtils.isEmpty(riSetup.getAllowModPartRev())) {
            riSetup.setAllowModPartRev("F");
        }
        if(StringUtils.isEmpty(riSetup.getAllowNcWoMrb())) {
            riSetup.setAllowNcWoMrb("F");
        }
        if(StringUtils.isEmpty(riSetup.getAlwDtEntOnLot())) {
            riSetup.setAlwDtEntOnLot("F");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiContract())) {
            riSetup.setAppliesToSiContract("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiFac())) {
            riSetup.setAppliesToSiFac("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiLoc())) {
            riSetup.setAppliesToSiLoc("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiMan())) {
            riSetup.setAppliesToSiMan("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiPartFamily())) {
            riSetup.setAppliesToSiPartFamily("F");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiPoNumber())) {
            riSetup.setAppliesToSiPoNumber("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiProgram())) {
            riSetup.setAppliesToSiProgram("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiProj())) {
            riSetup.setAppliesToSiProj("T");
        }
        if(StringUtils.isEmpty(riSetup.getAppliesToSiSup())) {
            riSetup.setAppliesToSiSup("T");
        }
        if(StringUtils.isEmpty(riSetup.getArdNumAtTrace())) {
            riSetup.setArdNumAtTrace("F");
        }
        if(StringUtils.isEmpty(riSetup.getAutofillManWSup())) {
            riSetup.setAutofillManWSup("F");
        }
        if(StringUtils.isEmpty(riSetup.getAutofillRcvrCrit())) {
            riSetup.setAutofillRcvrCrit("A");
        }
        if(StringUtils.isEmpty(riSetup.getCheckDupPnSn())) {
            riSetup.setCheckDupPnSn("M");
        }
        if(StringUtils.isEmpty(riSetup.getCheckPartRev())) {
            riSetup.setCheckPartRev("N");
        }
        if(StringUtils.isEmpty(riSetup.getCommCodeValidate())) {
            riSetup.setCommCodeValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getContractValidate())) {
            riSetup.setContractValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getCritInstHeaderToNc())) {
            riSetup.setCritInstHeaderToNc("T");
        }
        if(StringUtils.isEmpty(riSetup.getCritInstToNc())) {
            riSetup.setCritInstToNc("T");
        }
        if(StringUtils.isEmpty(riSetup.getCritRmrkHeaderToNc())) {
            riSetup.setCritRmrkHeaderToNc("T");
        }
        if(StringUtils.isEmpty(riSetup.getCritRmrkToNc())) {
            riSetup.setCritRmrkToNc("T");
        }
        if(StringUtils.isEmpty(riSetup.getDeactivateFaiForCots())) {
            riSetup.setDeactivateFaiForCots("F");
        }
        if(StringUtils.isEmpty(riSetup.getDispLotNmbrLabl())) {
            riSetup.setDispLotNmbrLabl("F");
        }
        if(StringUtils.isEmpty(riSetup.getEditExpirDate())) {
            riSetup.setEditExpirDate("T");
        }
        if(StringUtils.isEmpty(riSetup.getEnableConfigUpdate())) {
            riSetup.setEnableConfigUpdate("F");
        }
        if(StringUtils.isEmpty(riSetup.getFactoryValidate())) {
            riSetup.setFactoryValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getFirstReceipt())) {
            riSetup.setFirstReceipt("F");
        }
        if(StringUtils.isEmpty(riSetup.getForceFiIfFirst())) {
            riSetup.setForceFiIfFirst("F");
        }
        if(StringUtils.isEmpty(riSetup.getForceFiIfFirstArticle())) {
            riSetup.setForceFiIfFirstArticle("F");
        }
        if(StringUtils.isEmpty(riSetup.getForceRiMaintCmnts())) {
            riSetup.setForceRiMaintCmnts("T");
        }
        if(StringUtils.isEmpty(riSetup.getFrcDefectCodeFailCrit())) {
            riSetup.setFrcDefectCodeFailCrit("M");
        }
        if(StringUtils.isEmpty(riSetup.getHoldOpenInMrb())) {
            riSetup.setHoldOpenInMrb("T");
        }
        if(StringUtils.isEmpty(riSetup.getHostOrderNumValidate())) {
            riSetup.setHostOrderNumValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getIgnoreCritCert())) {
            riSetup.setIgnoreCritCert("T");
        }
        if(StringUtils.isEmpty(riSetup.getIgnorePartRev())) {
            riSetup.setIgnorePartRev("F");
        }
        if(StringUtils.isEmpty(riSetup.getInsertAutoSamp())) {
            riSetup.setInsertAutoSamp("F");
        }
        if(StringUtils.isEmpty(riSetup.getInvokeTraceControl())) {
            riSetup.setInvokeTraceControl("P");
        }
        if(StringUtils.isEmpty(riSetup.getLabelPrompt())) {
            riSetup.setLabelPrompt("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockoutZCritAql())) {
            riSetup.setLockoutZCritAql("T");
        }
        if(StringUtils.isEmpty(riSetup.getLockoutZCritInspLevel())) {
            riSetup.setLockoutZCritInspLevel("T");
        }
        if(StringUtils.isEmpty(riSetup.getLockContractFld())) {
            riSetup.setLockContractFld("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockInspectionRequired())) {
            riSetup.setLockInspectionRequired("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockPoFld())) {
            riSetup.setLockPoFld("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockPoLineFld())) {
            riSetup.setLockPoLineFld("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockProjectFld())) {
            riSetup.setLockProjectFld("F");
        }
        if(StringUtils.isEmpty(riSetup.getLockSiteCode())) {
            riSetup.setLockSiteCode("T");
        }
        if(StringUtils.isEmpty(riSetup.getManPartNumValidate())) {
            riSetup.setManPartNumValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getManProcessRefValidate())) {
            riSetup.setManProcessRefValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getNotifyFai())) {
            riSetup.setNotifyFai("F");
        }
        if(StringUtils.isEmpty(riSetup.getOutboundArdType())) {
            riSetup.setOutboundArdType("D");
        }
        if(StringUtils.isEmpty(riSetup.getPartFamilyValidate())) {
            riSetup.setPartFamilyValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getPartGroupValidate())) {
            riSetup.setPartGroupValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getPoInspRequiredValidate())) {
            riSetup.setPoInspRequiredValidate("N");
        }
        if(StringUtils.isEmpty(riSetup.getPoNumberValidate())) {
            riSetup.setPoNumberValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getPreventCompleteWoNc())) {
            riSetup.setPreventCompleteWoNc("T");
        }
        if(StringUtils.isEmpty(riSetup.getPrmptBfLblPrint())) {
            riSetup.setPrmptBfLblPrint("F");
        }
        if(StringUtils.isEmpty(riSetup.getPrntNonReqInsp())) {
            riSetup.setPrntNonReqInsp("F");
        }
        if(StringUtils.isEmpty(riSetup.getProgramValidate())) {
            riSetup.setProgramValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getRequireSerialMeasurements())) {
            riSetup.setRequireSerialMeasurements("T");
        }
        if(StringUtils.isEmpty(riSetup.getReqApprovalDiff())) {
            riSetup.setReqApprovalDiff("F");
        }
        if(StringUtils.isEmpty(riSetup.getReqArdOrNc())) {
            riSetup.setReqArdOrNc("F");
        }
        if(StringUtils.isEmpty(riSetup.getReqCritApproval())) {
            riSetup.setReqCritApproval("F");
        }
        if(StringUtils.isEmpty(riSetup.getReqInspectorAttach())) {
            riSetup.setReqInspectorAttach("F");
        }
        if(StringUtils.isEmpty(riSetup.getReqInspectorRemarks())) {
            riSetup.setReqInspectorRemarks("N");
        }
        if(StringUtils.isEmpty(riSetup.getReqPoLineNumSi())) {
            riSetup.setReqPoLineNumSi("T");
        }
        if(StringUtils.isEmpty(riSetup.getSalesOrdLineNumValidate())) {
            riSetup.setSalesOrdLineNumValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getSalesOrdNumValidate())) {
            riSetup.setSalesOrdNumValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getSkipactive())) {
            riSetup.setSkipactive("F");
        }
        if(StringUtils.isEmpty(riSetup.getSkipCoOfMelt())) {
            riSetup.setSkipCoOfMelt("F");
        }
        if(StringUtils.isEmpty(riSetup.getSkipCoOfOrigin())) {
            riSetup.setSkipCoOfOrigin("F");
        }
        if(StringUtils.isEmpty(riSetup.getStatusRequired())) {
            riSetup.setStatusRequired("T");
        }
        if(StringUtils.isEmpty(riSetup.getSupplierPartNumValidate())) {
            riSetup.setSupplierPartNumValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getToolNumbersEntered())) {
            riSetup.setToolNumbersEntered("N");
        }
        if(StringUtils.isEmpty(riSetup.getTraceCodeMethod())) {
            riSetup.setTraceCodeMethod("L");
        }
        if(StringUtils.isEmpty(riSetup.getUseDefIfnoCrit())) {
            riSetup.setUseDefIfnoCrit("T");
        }
        if(StringUtils.isEmpty(riSetup.getUseItemMasterCommRefNum())) {
            riSetup.setUseItemMasterCommRefNum("T");
        }
        if(StringUtils.isEmpty(riSetup.getUseItemMasterPartFamily())) {
            riSetup.setUseItemMasterPartFamily("T");
        }
        if(StringUtils.isEmpty(riSetup.getUseItemMasterPartGroup())) {
            riSetup.setUseItemMasterPartGroup("T");
        }
        if(StringUtils.isEmpty(riSetup.getUseProjectToProgram())) {
            riSetup.setUseProjectToProgram("F");
        }
        if(StringUtils.isEmpty(riSetup.getUseSupOrPnCert())) {
            riSetup.setUseSupOrPnCert("B");
        }
        if(StringUtils.isEmpty(riSetup.getUsingNcTrace())) {
            riSetup.setUsingNcTrace("T");
        }
        if(StringUtils.isEmpty(riSetup.getWarehouseValidate())) {
            riSetup.setWarehouseValidate("O");
        }
        if(StringUtils.isEmpty(riSetup.getZ14InitSampLvl())) {
            riSetup.setZ14InitSampLvl("Z14N");
        }
        if(StringUtils.isEmpty(riSetup.getZ14StopSampling())) {
            riSetup.setZ14StopSampling("T");
        }
        if(StringUtils.isEmpty(riSetup.getEnableRiCriteriaImport())) {
            riSetup.setEnableRiCriteriaImport("F");
        }
    }

    @Transactional
    public RiSetupResponseDTO getRiSetup(BusinessUnitOnlyRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());

        RiSetupResponseDTO response = receivingDAO.getRiSetup(session, req.getBusinessUnit());
        if(response.getRiSetup() == null) {
            RiSetup riSetup = new RiSetup();
            response.setRiSetup(riSetup);
            riSetup.setBusinessUnit(req.getBusinessUnit());
            setRiSetupDefaults(riSetup);
            setRiSetupRequired(riSetup);
        }
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(session, req.getBusinessUnit(), "", ""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(session, buList, "RI"));
        response.setOperationStati(gOperationStatusDAO.getOperationStatusList(session, buList, "RI"));
        response.setAutoInspectionList(gAutoLevelDAO.getAutoLevelsList(userInfo.getBusinessUnit()));
        return response;
    }

    public RiSetupResponseDTO getRiSetupVersion(RISetupVersionRequestDTO req) throws Exception {
        RiSetupResponseDTO response = new RiSetupResponseDTO();
        RiSetup riSetup = receivingDAO.getRiSetupVersion(req.getBusinessUnit(), req.getRisetupSn());
        if(riSetup != null) {
            response.setRiSetup(riSetup);
        } else {
            response.setMessage("RECORD_NOT_FOUND");
        }
        return response;
    }

    private String validateRiSetup(RiSetup riSetup) {
        // Activation
        if(!"T".equals(riSetup.getFirstReceipt())) {
            riSetup.setFirstReceipt("F");
            riSetup.setForceFiIfFirst("F");
        }
        if(!"T".equals(riSetup.getActivateFirstArticle())) {
            riSetup.setActivateFirstArticle("F");
            riSetup.setForceFiIfFirstArticle("F");
            riSetup.setActivateFaiRslt("F");
            riSetup.setNotifyFai("F");
            riSetup.setNewFaiMonthsNoReceipts(null);
        }
        if(riSetup.getLabelSn() == 0) {
            riSetup.setLabelPrompt("F");
            riSetup.setAllowLblPrintingStarted("F");
        }
        // Integration
        if(!"T".equals(riSetup.getUsingNcTrace())) {
            riSetup.setUsingNcTrace("F");
            riSetup.setPreventCompleteWoNc("F");
            riSetup.setAllowNcWoMrb("F");
        }
        if(!"T".equals(riSetup.getAllowDefectCode())) {
            riSetup.setAllowDefectCode("F");
            riSetup.setCritInstToNc("F");
            riSetup.setCritRmrkToNc("F");
        }
        if(!"T".equals(riSetup.getCritInstToNc())) {
            riSetup.setCritInstToNc("F");
            riSetup.setCritInstHeaderToNc("F");
        }
        if(!"T".equals(riSetup.getCritRmrkToNc())) {
            riSetup.setCritRmrkToNc("F");
            riSetup.setCritRmrkHeaderToNc("F");
        }
        if("D".equals(riSetup.getOutboundArdType())) {
            riSetup.setReqArdOrNc("F");
            riSetup.setArdNumAtTrace("F");
        }
        // Code Usage
        if(!"T".equals(riSetup.getAllowDefectCode())) {
            riSetup.setFrcDefectCodeFailCrit("N");
        }
        if(!"T".equals(riSetup.getAllowAutoGenTraceCode())) {
            riSetup.setAllowAutoGenTraceCode("F");
            riSetup.setTraceCodeMethod("L");
        }
        // Criteria
        if(!"T".equals(riSetup.getReqCritApproval())) {
            riSetup.setReqCritApproval("F");
            riSetup.setReqApprovalDiff("F");
            riSetup.setApprovalGroup(null);
        }
        // Skiplot
        if(!"T".equals(riSetup.getSkipactive())) {
            riSetup.setSkipactive("F");
            riSetup.setSkipLotReject("F");
            riSetup.setSkipLotScrap("F");
            riSetup.setSkipLotMrb("F");
            riSetup.setSkipLotEmailTo(null);
            riSetup.setSkipLotKeyRel(null);
        }
        // Sampling
        if(!"T".equals(riSetup.getActivateSamplingOverride())) {
            riSetup.setActivateSamplingOverride("F");
        }
        // Default
        // Comments

        // No real validations, so return null
        return null;
    }

    public RiSetupResponseDTO saveRiSetup(RISetupRequestDTO req) throws Throwable {

        String message = validateRiSetup(req.getRiSetup());
        if(StringUtils.isNotEmpty(message)) {
            RiSetupResponseDTO response = new RiSetupResponseDTO();
            response.setMessage(message);
            return response;
        }

        String businessUnit = req.getRiSetup().getBusinessUnit();
        if(StringUtils.isEmpty(businessUnit)) {
            businessUnit = userInfo.getBusinessUnit();
        }

        long sn = receivingDAO.getMaxRisetupSn(businessUnit);
        RiSetup riSetup = new RiSetup();
        String[] exclusions = {"riSetupPk", "risetupSn"};
        copyProperties(req.getRiSetup(), riSetup, exclusions);
        riSetup.setBusinessUnit(businessUnit);
        setRiSetupDefaults(riSetup);
        setRiSetupRequired(riSetup);
        riSetup.setRevisedBy(userInfo.getLoginId());
        riSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        sn++;
        riSetup.setRisetupSn(sn);
        //
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            // save riSetup
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(req.isCommentsChanged()) {
                Long mtsn = req.getRiSetup().getCommentsMtsn();
                mtsn = memosDAO.updateMemo(session, "RI", req.getCommentsText(), businessUnit, (mtsn != null ? mtsn : 0L));
                riSetup.setCommentsMtsn(mtsn);
            }
            if(req.isPageHeaderChanged()) {
                Long mtsn = req.getRiSetup().getPageHeaderMtsn();
                mtsn = memosDAO.updateMemo(session, "RI", req.getPageHeaderText(), businessUnit, (mtsn != null ? mtsn : 0L));
                riSetup.setPageHeaderMtsn(mtsn);
            }
            if(req.isPageFooterChanged()) {
                Long mtsn = req.getRiSetup().getPageFooterMtsn();
                mtsn = memosDAO.updateMemo(session, "RI", req.getPageFooterText(), businessUnit, (mtsn != null ? mtsn : 0L));
                riSetup.setPageFooterMtsn(mtsn);
            }

            session.save(riSetup);

            // save Layout
            if(StringUtils.isNotEmpty(req.getScreenName()) && StringUtils.isNotEmpty(req.getLayoutObject())) {
                Boolean isUpdateSuccess = false;
                String loginId = userInfo.getLoginId();
                String screenName = req.getScreenName();
                String typeCode = "RI";
                long typeRev = sn;
                String layoutObject = req.getLayoutObject();
                isUpdateSuccess = uiLayoutDAO.saveOrUpdateUILayout(session, loginId, screenName, typeCode, typeRev, businessUnit, layoutObject);
                if(!isUpdateSuccess) {
                    throw new Exception("Transaction failed to updated the UI Layout Object");
                }
            }

            tx.commit();
            session.close ();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            if(tx != null) {
                tx.rollback();
                session.close();
            }
            throw e;
        }

        RiSetupResponseDTO response = receivingDAO.getRiSetup(businessUnit);
        return response;
    }

    public RiPriorityByInspListResponseDTO getRiPriorityByInspList(RiPriorityByInspListRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RiPriorityByInspDTO> records = receivingDAO.getRiPriorityByInspList(request, businessUnitList);
        List<RiPriorityByInspDTO> result = records.stream()
                .filter(record -> !exportLicenseSvc.exportRestricted(record.getPartNumber(), "", Boolean.TRUE))
                .collect(Collectors.toList());
        RiPriorityByInspListResponseDTO response = new RiPriorityByInspListResponseDTO();
        response.setRiPriorityByInspList(result);
        return response;
    }

    public RiRecordPriorityUpdateResponseDTO updateRiRecordPriority(RiRecordPriorityUpdateRequestDTO request) throws Exception {
        RiRecordPriorityUpdateResponseDTO response = new RiRecordPriorityUpdateResponseDTO();
        RiRecord record = receivingDAO.getRiRecord(request.getBusinessUnit(), request.getRisn(), null);
        if(!isNull(record)) {
            record.setInspPriority(request.getInspPriority());
            record.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(record);
            RiPriorityByInspListRequestDTO listRequest = new RiPriorityByInspListRequestDTO();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(request.getBusinessUnit());
            listRequest.setRisn(request.getRisn());
            List<RiPriorityByInspDTO> records = receivingDAO.getRiPriorityByInspList(listRequest, businessUnitList);
            if(!isNull(records) && !records.isEmpty() && !exportLicenseSvc.exportRestricted(records.get(0).getPartNumber(), "", Boolean.TRUE)) {
                response.setRiPriorityByInsp(records.get(0));
            }
        } else {
            response.setMessage("RI_RECORD_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @Transactional
    public BaseDTO updateSiRecordTotalQty(UpdateSiRecordTotalQtyRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        BaseDTO response = new BaseDTO();
        RiRecord record = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        if (!isNull(record)) {
            BigDecimal totalQtyRcvd = record.getSrcTotalQtyRcvd().add(req.getTotalQtyChange());
            if (totalQtyRcvd.compareTo(record.getLotQty()) > 0) {
                totalQtyRcvd = record.getLotQty();
            }
            record.setSrcTotalQtyRcvd(totalQtyRcvd);
            BigDecimal srcRemainQty = record.getSrcRmainQtyAcpt().subtract(req.getTotalQtyChange());
            record.setSrcRmainQtyAcpt(srcRemainQty);
            if(srcRemainQty.compareTo(BigDecimal.ZERO) <= 0) {
                record.setSrcFullyReceived("T");
            }
            receivingDAO.saveRiRecord(session, record);
        } else {
            response.setMessage("RI_RECORD_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public RiMaintainLocByInspListResponseDTO getRiMaintainLocByInspList(RiMaintainLocByInspListRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<RiMaintainLocByInspDTO> records = receivingDAO.getRiMaintainLocByInspList(request, businessUnitList, maxplus);
        RiMaintainLocByInspListResponseDTO response = new RiMaintainLocByInspListResponseDTO();
        if (records != null && max > 0 && records.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
        List<RiMaintainLocByInspDTO> result = records.stream()
                .filter(record -> !exportLicenseSvc.exportRestricted(record.getPartNumber(), "", Boolean.TRUE))
                .collect(Collectors.toList());
        if (max > 0 && result.size() > max) {
            result.subList(max, result.size()).clear();
        }
        response.setRiMaintainLocByInspList(result);
        return response;
    }

    public RiRecordLocationUpdateResponseDTO updateRiRecordLocation(RiRecordLocationUpdateRequestDTO request) throws Exception {
        RiRecordLocationUpdateResponseDTO response = new RiRecordLocationUpdateResponseDTO();
        RiRecord record = receivingDAO.getRiRecord(request.getBusinessUnit(), request.getRisn(), null);
        if(!isNull(record)) {
            record.setLocation(request.getLocation());
            record.setWarehouse(request.getWarehouse());
            record.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(record);
            RiMaintainLocByInspListRequestDTO listRequest = new RiMaintainLocByInspListRequestDTO();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(request.getBusinessUnit());
            listRequest.setRisn(request.getRisn());
            List<RiMaintainLocByInspDTO> records = receivingDAO.getRiMaintainLocByInspList(listRequest, businessUnitList, 0);
            if(!isNull(records) && !records.isEmpty() && !exportLicenseSvc.exportRestricted(records.get(0).getPartNumber(), "", Boolean.TRUE)) {
                response.setRiMaintainLocByInsp(records.get(0));
            }
        } else {
            response.setMessage("RI_RECORD_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public RiPriorityListResponseDTO getRiPriorityList(RiPriorityListRequestDTO request) throws Exception {
        RiPriorityListResponseDTO response = new RiPriorityListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RiPriorityWithNamesDTO> priorityList = receivingDAO.getRiPriorityList(request, businessUnits).stream()
                .filter(record -> !exportLicenseSvc.exportRestricted(record.getPartNumber(), "", Boolean.TRUE))
                .collect(Collectors.toList());
        response.setRiPriorityList(priorityList);
        return response;
    }

    private RiPriorityUpdateResponseDTO validateSaveRiPriority(RiPriorityUpdateRequestDTO request) {
        RiPriorityUpdateResponseDTO response = new RiPriorityUpdateResponseDTO();
        RiPriorityListRequestDTO listRequest = new RiPriorityListRequestDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRiPriorityRecord().getBusinessUnit());
        List<RiPriorityWithNamesDTO> priorityList = receivingDAO.getRiPriorityList(listRequest, businessUnits);

        FindPartNumberRequestDTO partNumberRequestDTO = new FindPartNumberRequestDTO();
        partNumberRequestDTO.setBusinessUnit(request.getRiPriorityRecord().getBusinessUnit());
        partNumberRequestDTO.setPartNumber(request.getRiPriorityRecord().getPartNumber());
        FindPartNumberResponseDTO findPartNumberResponseDTO = lookupService.findPartNumberList(partNumberRequestDTO);

        if (findPartNumberResponseDTO.getgItemMasterList().size() == 0) {
            response.setMessage("ENTER_VALID_PART_NUMBER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        for(RiPriorityWithNamesDTO dto : priorityList) {
            if(!isNullorEmpty(request.getRiPriorityRecord().getPartNumber()) && !isNullorEmpty(dto.getPartNumber())
                    && request.getRiPriorityRecord().getPartNumber().equals(dto.getPartNumber())) {
                response.setMessage("DUPLICATE_PART_NUMBER_PRIORITY_RECORD");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            if(!isNullorEmpty(request.getRiPriorityRecord().getProject()) && !isNullorEmpty(dto.getProject())
                    && request.getRiPriorityRecord().getProject().equals(dto.getProject())) {
                response.setMessage("DUPLICATE_PROJECT_PRIORITY_RECORD");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            if(!isNullorEmpty(request.getRiPriorityRecord().getPoNumber()) && request.getRiPriorityRecord().getLineNumber() != null
                && !isNullorEmpty(dto.getPoNumber()) && dto.getLineNumber() != null
                    && request.getRiPriorityRecord().getPoNumber().equals(dto.getPoNumber())
                    && request.getRiPriorityRecord().getLineNumber().equals(dto.getLineNumber())) {
                response.setMessage("DUPLICATE_PO_NUMBER_LINE_COMBINATION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        return null;
    }

    public RiPriorityUpdateResponseDTO updateSaveRiPriority(RiPriorityUpdateRequestDTO request) throws Exception {
        RiPriorityUpdateResponseDTO response = new RiPriorityUpdateResponseDTO();
        RiPriority oldRecord;
        RiPriority newRecord = new RiPriority();
        Date currentDate = utilDAO.getCurrentUTCDate();
        if(!request.isIsNew()) {
            oldRecord = receivingDAO.getRiPriority(request.getRiPriorityRecord().getBusinessUnit(), request.getRiPriorityRecord().getRiPrioritySn());
            if(isNull(oldRecord)) {
                response.setMessage("RI_PRIORITY_NOT_FOUND");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
            copyProperties(oldRecord, newRecord);
        } else {
            RiPriorityUpdateResponseDTO validateResponse = validateSaveRiPriority(request);
            if(!isNull(validateResponse)) {
                return validateResponse;
            }
            newRecord.setDateAdded(currentDate);
            newRecord.setAddedBy(userInfo.getLoginId());
            newRecord.setBusinessUnit(request.getRiPriorityRecord().getBusinessUnit());
        }
        String[] excluded = {"riPriorityPk", "dateAdded", "addedBy", "editDate", "editBy", "businessUnit"};
        copyProperties(request.getRiPriorityRecord(), newRecord, excluded);
        newRecord.setEditDate(currentDate);
        newRecord.setEditBy(userInfo.getLoginId());
        receivingDAO.updateSaveRiPriority(newRecord, request.isIsNew());
        RiPriorityListRequestDTO listRequest = new RiPriorityListRequestDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getRiPriorityRecord().getBusinessUnit());
        listRequest.setRiPrioritySn(newRecord.getRiPrioritySn());
        List<RiPriorityWithNamesDTO> newerRecords = receivingDAO.getRiPriorityList(listRequest, businessUnits);
        if(!newerRecords.isEmpty()) {
            response.setRiPriorityRecord(newerRecords.get(0));
        }
        response.setPriorityChangeList(receivingDAO.getRiRecordPerPriorityChange(newRecord.getPartNumber(), newRecord.getProject(), newRecord.getPoNumber(), newRecord.getLineNumber(), newRecord.getBusinessUnit()));
        return response;
    }

    public RiPriorityUpdateResponseDTO updateRiRecordsPriority(RiPriorityUpdateRequestDTO req) throws Exception {
        RiPriorityUpdateResponseDTO response = new RiPriorityUpdateResponseDTO();
        List<RiRecord> priorityChangeList = receivingDAO.getRiRecordPerPriorityChange(req.getRiPriorityRecord().getPartNumber(), req.getRiPriorityRecord().getProject(), req.getRiPriorityRecord().getPoNumber(), req.getRiPriorityRecord().getLineNumber(), req.getRiPriorityRecord().getBusinessUnit());
        for(RiRecord ri : priorityChangeList) {
            ri.setInspPriority(req.getRiPriorityRecord().getInspPriority());
            ri.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(ri);
        }
        return response;
    }

    public BaseDTO deleteRiPriority(RiPriorityDeleteRequestDTO request) {
        BaseDTO response = new BaseDTO();
        RiPriority record = receivingDAO.getRiPriority(request.getBusinessUnit(), request.getRiPrioritySn());
        if(!isNull(record)) {
            receivingDAO.deleteRiPriority(record);
        } else {
            response.setMessage("RI_PRIORITY_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @Transactional
    public BaseDTO saveRiTransactListFromNC(RITransactListRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        saveRiTransactListFromNc(session, req.getTransactList());
        return response;
    }

    @Transactional
    public RITransactListResponseDTO saveRiTransactList(RITransactListRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return saveRiTransactList(session, req);
    }

    public RITransactListResponseDTO saveRiTransactList(Session session, RITransactListRequestDTO req) throws Exception {
        return saveRiTransactList(session, req, false);
    }

    public RITransactListResponseDTO saveRiTransactList(Session session, RITransactListRequestDTO req, Boolean isFromInterface) throws Exception {
        RITransactListResponseDTO response = new RITransactListResponseDTO();

        ResultAndMessage resultPair;
        Map<String, String[]> fails = new HashMap();
        List<String> warningsAccepted = req.getUserAcceptedWarnings();

        String businessUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(session, businessUnit);

        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);

        RiRecord riRecord = receivingDAO.getRiRecord(session, businessUnit, req.getRisn(), null);

        if(!"N".equals(riSetup.getInvokeTraceControl()) && (!req.isSerialOnly() || req.isDoValidation()) && (req.getUserAcceptedAllWarnings() == null || req.getUserAcceptedAllWarnings() == false)) {

            GItemMaster part = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);

            String fkey = validateByPartTrace(req.getTransactList(), getTraceabilityInformation(req.getBusinessUnit(),
                            riRecord.getWarehouse(), riRecord.getPartNumber(), part), riRecord.getLotQty(), "S".equals(riRecord.getInspOrigin()),
                                "T".equals(riRecord.getIsSerialized()), "T".equals(riRecord.getIsLotControlled()));

            if(fkey.length() > 0) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(false);
                if("M".equals(riSetup.getInvokeTraceControl())) {
                    resultPair.setMessage("TRACE_MISSING_WARN");
                    addThisFailure(fails, resultPair, ValidationType.Lookup, fkey, warningsAccepted);
                } else {
                    resultPair.setMessage("TRACEABLE_REQUIRED");
                    addThisFailure(fails, resultPair, ValidationType.Validation, fkey, warningsAccepted);
                }
            }
        }

        if(!"T".equals(riRecord.getReinspect()) &&
                !"N".equals(riSetup.getCheckDupPnSn()) &&
                !req.getTransactList().isEmpty() &&
                (buList != null && !buList.isEmpty()) &&
                (req.getUserAcceptedAllWarnings() == null || req.getUserAcceptedAllWarnings() == false)) {
            List<String> serialNumbers = getSerialList(req.getTransactList());
            if(serialNumbers != null && !serialNumbers.isEmpty()) {
                List<RiTransact> curList = receivingDAO.getRiTransactForListActive(session, riRecord.getPartNumber(), buList, riRecord.getReceiverNum(), serialNumbers, riRecord.getInspOrigin());
                if (!curList.isEmpty()) {
                    resultPair = new ResultAndMessage();
                    resultPair.setIsSuccessful(false);
                    if ("M".equals(riSetup.getCheckDupPnSn())) {
                        resultPair.setMessage("DUP_SN_FOR_INSPECT_WARN");
                        addThisFailure(fails, resultPair, ValidationType.Lookup, "serialNum", warningsAccepted);
                    } else {
                        resultPair.setMessage("DUP_SN_FOR_INSPECT");
                        addThisFailure(fails, resultPair, ValidationType.Validation, "serialNum", warningsAccepted);
                    }
//                return response;
                }
            }
        }

        String tempMessage = "";
        if(fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
            response.setMessage(tempMessage.trim());
            return response;
        }

        session.clear();

        if(req.isDeleteMissing()) {
            List<RiTransactDTO> tlist = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), buList);
            for (RiTransact rtAdd : req.getTransactList()) {
                for(int i = 0; i < tlist.size(); i++) {
                    RiTransactDTO rtOrig = tlist.get(i);
                    if (rtOrig.getBusinessUnit().equals(rtAdd.getBusinessUnit()) && rtAdd.getRiTransactSn() == rtOrig.getRiTransactSn()) {
                        tlist.remove(i);
                        i--;
                    }
                }
            }
            for(RiTransactDTO dto : tlist) {
                RiTransact rt = new RiTransact();
                copyProperties(dto, rt);
                rt.setRStatus("I");
                rt.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                riTransactDAO.saveRiTransact(session, rt);
                if (!isNullorEmpty(rt.getBeginningSn())) {
                    List <RiSerial> riSerialList = riSerialsDAO.getRiSerialList(session, rt.getReceiverNum(), rt.getPartNumber(),
                            rt.getBeginningSn(), rt.getBusinessUnit(), "A");
                    if (riSerialList != null && riSerialList.size() > 0) {
                        RiSerial riSerial = riSerialList.get(0);
                        riSerial.setRStatus("I");
                        riSerialsDAO.saveSISerials(session, riSerial);
                    }
                }
            }
        }

        if("T".equals(riSetup.getAllowAutoGenTraceCode())) {
            GProgramCode program = programDAO.getProgram(riRecord.getProgramCode(), buList);
            boolean proceed = true;
            if(!isNull(program) && !"T".equals(program.getUseAutogenTraceInRi())) {
                proceed = false;
            }
            if(proceed) {
                if ("L".equals(riSetup.getTraceCodeMethod())) {
                    List<String> businessUnits = new ArrayList<>();
                    businessUnits.add(riRecord.getBusinessUnit());
                    List<RiTransactDTO> oldList = receivingDAO.getOldRiTransactList(session, riRecord.getReceiverNum(), businessUnits);
                    long latestLongTraceCode = getLatestLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), oldList);
                    for(RiTransact rt : req.getTransactList()) {
                        if(isNullorEmpty(rt.getTraceCode()) && rt.getRiTransactSn() == 0) {
                            rt.setTraceCode(generateLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), latestLongTraceCode));
                            latestLongTraceCode = (latestLongTraceCode + 1) % (10 * 10 * 10); // wrap around three decimal digits
                        }
                    }
                } else {
                    Long latestShortTraceCode = parseShortTraceCode(riSetup.getLastShortValueUsed());
                    if(isNull(latestShortTraceCode)) {
                        latestShortTraceCode = 0L;
                    }
                    for(RiTransact rt : req.getTransactList()) {
                        if(isNullorEmpty(rt.getTraceCode()) && rt.getRiTransactSn() == 0) {
                            latestShortTraceCode = (latestShortTraceCode + 1) % (26 * 26 * 26 * 26 * 26); // wrap around five base-26 (A-Z) digits
                            rt.setTraceCode(generateShortTraceCode(latestShortTraceCode));
                        }
                    }
                    riSetup.setLastShortValueUsed(generateShortTraceCode(latestShortTraceCode));
                    session.saveOrUpdate(riSetup);
                }
            }
        }

        Map<String, String> correspondingOldSnBySN = new HashMap<>();
        if (req.getRiModifyKeyDataUpdateDTOList() != null && req.getRiModifyKeyDataUpdateDTOList().size() > 0) {
            Map<String, String> correspondingNewSnByOldSn = new HashMap<>();
            Map<String, RiTransact> riTransactBySn = new HashMap<>();
            correspondingOldSnBySN = req.getRiModifyKeyDataUpdateDTOList().stream()
                    .collect(toMap(RiModifyKeyDataUpdateDTO::getNewSerialNum, RiModifyKeyDataUpdateDTO::getOldSerialNum));

            correspondingNewSnByOldSn = req.getRiModifyKeyDataUpdateDTOList().stream()
                    .collect(toMap(RiModifyKeyDataUpdateDTO::getOldSerialNum, RiModifyKeyDataUpdateDTO::getNewSerialNum));

            riTransactBySn = req.getTransactList().stream()
                    .collect(toMap(RiTransact::getBeginningSn, Function.identity()));

            List <String> oldSerials = new ArrayList<>();
            Set <String> newSerials = new HashSet<>();
            for (RiModifyKeyDataUpdateDTO item : req.getRiModifyKeyDataUpdateDTOList()) {
                if (!isNullorEmpty(item.getOldSerialNum())) {
                    oldSerials.add(item.getOldSerialNum());
                }
                if (!isNullorEmpty(item.getNewSerialNum())) {
                    newSerials.add(item.getNewSerialNum());
                }
            }
            for(String oldSerial : oldSerials) {
                if (!newSerials.contains(oldSerial)) {
                    RiTransact riTransact = riTransactBySn.get(correspondingNewSnByOldSn.get(oldSerial));
                    if (!isNull(riTransact)) {
                        riSerialsDAO.inactivateRiSerial(session, riTransact.getReceiverNum(), riTransact.getPartNumber(), oldSerial, riTransact.getBusinessUnit());
                    }
                }
            }
        }

        for(RiTransact rt : req.getTransactList()) {
            transactMinInfo(rt, riRecord);
            rt.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            riTransactDAO.saveRiTransact(session, rt);

            String oldSerialNumber = null;
            if (!isNullorEmpty(rt.getBeginningSn())) {
                oldSerialNumber = correspondingOldSnBySN.get(rt.getBeginningSn());
            }
            if (!isNullorEmpty(oldSerialNumber)) {
                createOrUpdateRiSerialFromRiTransact(session, rt);
                if (rt.getRiNcsn() != null && rt.getRiNcsn() > 0) {
                    updateNcSerialMasterForModifyKeyData(session, rt, oldSerialNumber);
                }
            } else if (req.isSerialOnly()) {
                createOrUpdateRiSerialFromRiTransact(session, rt);
            }
            
            if (!isNull(rt.getInventoryItemNumber())) {
                TcmInventory inventory = tcmInventoryDAO.getTCMInventory(Arrays.asList(rt.getBusinessUnit()), rt.getInventoryItemNumber());
                if (inventory != null && !inventory.getInitialContainerQty().equals(rt.getQtySn())) {
                    inventory.setInitialContainerQty(rt.getQtySn());
                    inventory.setRemainingContainerQty(rt.getQtySn());
                    inventory.setReasonForAdjustment("Receiving Inspection Traceability update");
                    String currentLoggedInUser = utilService.getCurrentLoginId();
                    inventory.setRevisedBy(currentLoggedInUser);
                    inventory.setRevision(inventory.getRevision() + 1);
                    inventory.setDateRevised(utilDAO.getCurrentUTCDate());
                    tcmInventoryDAO.saveOrUpdateInventory(inventory, false);
                }
            }
        }

        session.flush();

        List<RiTransactDTO> tlist = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), buList);
        response.setTransactList(tlist);

        return response;
    }

    private void createOrUpdateRiSerialFromRiTransact(Session session, RiTransact riTransact) throws Exception {
        List<RiSerial> riSerialList = riSerialsDAO.getRiSerialList(session, riTransact.getReceiverNum(), riTransact.getPartNumber(),
                riTransact.getBeginningSn(), riTransact.getBusinessUnit(), "");
        if (riSerialList == null || riSerialList.size() == 0) {
            RiSerial riSerial = riSerialsDAO.prepareNewRiSerialFromRiTransact(riTransact);
            riSerialsDAO.saveSISerials(session, riSerial);
        } else {
            RiSerial riSerial = riSerialList.get(0);
            if ("I".equals(riSerial.getRStatus())) {
                riSerial.setRStatus("A");
                riSerialsDAO.saveSISerials(session, riSerial);
            }
        }
    }

    private void updateNcSerialMasterForModifyKeyData(Session session, RiTransact riTransact, String oldSerialNum) throws Exception{
        NcSerialMaster ncSerialMaster = nonconformanceDAO.getNcSerialMaster(session, riTransact.getRiNcsn(), oldSerialNum, riTransact.getBusinessUnit());
        if(!isNull(ncSerialMaster)) {
            ncSerialMaster.setSn(riTransact.getBeginningSn());
            ncSerialMaster.setLotCode(riTransact.getLotCode());
            ncSerialMaster.setDateCode(riTransact.getDateCode());
            ncSerialMaster.setHeatCode(riTransact.getHeatCode());
            ncSerialMaster.setTraceCode(riTransact.getTraceCode());

            nonconformanceDAO.writeNcSerialMaster(session, ncSerialMaster, false);
        }
    }

    public long getLatestLongTraceCode(String receiverNum, String businessUnit, List<RiTransactDTO> tlist) {
        long current = 1;
        long riTransactSn = 0;
        for(RiTransactDTO dto : tlist) {
            Long dtoTraceCode = parseLongTraceCode(receiverNum, businessUnit, dto.getTraceCode());
            if ((dto.getRiTransactSn() > riTransactSn) && !isNull(dtoTraceCode)) {
                riTransactSn = dto.getRiTransactSn();
                current = (dtoTraceCode + 1) % (10 * 10 * 10); // wrap around three decimal digits
            }
        }
        return current;
    }

    public Long parseLongTraceCode(String receiverNum, String businessUnit, String code) {
        if(isNull(code)) {
            return null;
        }
        if(code.length() >= businessUnit.length()) {
            if(!code.substring(0, businessUnit.length()).equals(businessUnit)) {
                return null;
            } else {
                code = code.substring(businessUnit.length());
            }
        }
        if(code.length() >= receiverNum.length()) {
            if(!code.substring(0, receiverNum.length()).equals(receiverNum)) {
                return null;
            } else {
                code = code.substring(receiverNum.length());
            }
        }
        if(code.length() == 3) {
            try {
                Long value = Long.valueOf(code);
                if(value >= 0) {
                    return value;
                } else {
                    return null;
                }
            } catch (NumberFormatException e) {
                return null;
            }
        } else {
            return null;
        }
    }

    public String generateLongTraceCode(String receiverNum, String businessUnit, long code) {
        StringBuilder sb = new StringBuilder();
        code = code % 1000;
        while(code > 0) {
            long digit = code % 10;
            char letter = (char)((int)digit + (int)'0');
            sb.insert(0, letter);
            code = code / 10;
        }
        while(sb.length() < 3) {
            sb.insert(0, '0');
        }
        sb.insert(0, receiverNum);
        sb.insert(0, businessUnit);
        return sb.toString();
    }

    public Long parseShortTraceCode(String code) {
        if(isNull(code)) {
            return null;
        }
        if(code.length() != 5) {
            return null;
        }
        long current = 0;
        for(int i = 0; i < code.length(); i++) {
            int codePoint = (int)code.charAt(i);
            if(codePoint < (int)'A' || codePoint > (int)'Z') {
                return null;
            }
            current = (current * 26) + (codePoint - (int)'A');
        }
        return current;
    }

    public String generateShortTraceCode(long code) {
        StringBuilder sb = new StringBuilder();
        while(code > 0) {
            long digit = code % 26;
            char letter = (char)((int)digit + (int)'A');
            sb.insert(0, letter);
            code = code / 26;
        }
        while(sb.length() < 5) {
            sb.insert(0, 'A');
        }
        if(sb.length() == 5) {
            return sb.toString();
        } else {
            String string = sb.toString();
            return string.substring(string.length() - 5);
        }
    }

    @Transactional
    public RICriteriaAuxResponseDTO getRiInspectAuxData(RICriteriaAuxRequestDTO req) throws Throwable {
        RICriteriaAuxResponseDTO response = new RICriteriaAuxResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());

        List<GDefectCodes> dlist = defectCodesDAO.getDefectCodes(session, "RI", buList);
        response.setDefectCodes(dlist);

        List<RiToolUsageDTO> tlist = riToolUsageDAO.getRiToolUsage(session, req.getBusinessUnit(), req.getRisn());
        response.setToolList(tlist);

        List<GOperationStatus> olist = gOperationStatusDAO.getOperationStatusList(session, buList, "RI");
        response.setOperationStati(olist);

        return response;
    }

    public RICriteriaListResponseDTO modifyBlankCriteria(RIBlankCritModRequestDTO req) throws Throwable {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();
        RiResult riResult = null;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            riResult = riResultDAO.getRiResult(session, req.getRiResultPk());
            if(!"X".equals(riResult.getCritType())) {
                response.setMessage("NOT_BLANK_CRITERIA");
                return response;
            }

            if(StringUtils.isNotEmpty(req.getBlankCritDesc())) {
                riResult.setBlankCritDesc(req.getBlankCritDesc());
            }

            if(req.isBlankInstChanged()) {
                long existMtsn = (riResult.getBlankInstMtsn() != null ? riResult.getBlankInstMtsn() : 0);
                long mtsn = memosDAO.updateMemo(session, "RI", req.getBlankInstText(), req.getBusinessUnit(), existMtsn);
                riResult.setBlankInstMtsn(mtsn);
            }
            if(req.getInstAttachmentGrp() > 0) {
                riResult.setInstAttachmentGrp(req.getInstAttachmentGrp());
            }
            tx.commit();

        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        RICriteriaRecordDTO dto = new RICriteriaRecordDTO();
        copyProperties(riResult, dto);
        dto.setInstMtsn(riResult.getBlankInstMtsn());
        dto.setCritDesc(riResult.getBlankCritDesc());
        List<RICriteriaRecordDTO> list = new ArrayList<>();
        list.add(dto);

        response.setRiCriteriaRecords(list);
        return response;
    }

    public RICriteriaListResponseDTO addBlankCriteria(RIBlankCritInsertRequestDTO req) throws Throwable {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        RiSetup riSetup = riSetupDAO.getSiConfig(req.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<RICriteriaRecordDTO> riCriteriaRecordList = receivingDAO.getRiCriteriaRecords(businessUnitList, req.getRisn(), "T".equals(riSetup.getReqCritApproval()), req.getInspOrigin());

        ReceiverResult exist;

        if ("S".equals(req.getInspOrigin())) {
            exist = riResultDAO.getRiSrcResult(req.getAddAfter());
        } else {
            exist = riResultDAO.getRiResult(req.getAddAfter());
        }

        long critSn = -1L;
        long order = 0;
        String critCode = "";
        if(exist != null) {
            order = (exist.getCritCodeOrder() != null ? exist.getCritCodeOrder() : 0);
            critCode = exist.getCritCode();
            for(RICriteriaRecordDTO dto : riCriteriaRecordList) {
                if (critCode.equals(dto.getCritCode()) && dto.getCritSn() >= critSn) {
                    critSn = dto.getCritSn() + 1L;
                }
            }
        }
        order++;

        ReceiverResult receiverResult;

        if ("S".equals(req.getInspOrigin())) {
            receiverResult = new RiSrcResult();
        } else {
            receiverResult = new RiResult();
        }

        receiverResult.setCritCode(critCode);
        receiverResult.setCritSn(critSn);
        receiverResult.setCritRev(1L);
        receiverResult.setBusinessUnit(req.getBusinessUnit());
        receiverResult.setCritCodeOrder(order);
        receiverResult.setFaiComplete("F");
        receiverResult.setIntCritType("N");
        receiverResult.setOriginatingBusinessUnit(req.getBusinessUnit());
        receiverResult.setResultAttachmentGrp(0L);
        receiverResult.setRevision(1L);
        receiverResult.setCritType("X");
        receiverResult.setSampleSize(BigDecimal.ZERO);
        receiverResult.setRejectQty(BigDecimal.ZERO);

        receiverResult.setBlankCritDesc(req.getBlankCritDesc());
        receiverResult.setInstAttachmentGrp(req.getInstAttachmentGrp());

        RiNumResult riNumResult = buildNumResult(req.getRisn(), req.getBusinessUnit(), null, receiverResult.getCritCode(), receiverResult.getCritSn(), "X", "A", null, false);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            long newInstMtsn = memosDAO.updateMemo(session, "RI", req.getBlankInstText(), req.getBusinessUnit(), 0L);
            receiverResult.setBlankInstMtsn(newInstMtsn);

            if ("S".equals(req.getInspOrigin())) {
                RiSrcResult riSrcResult = new RiSrcResult();
                copyProperties(receiverResult, riSrcResult);
                riSrcResult.setSrcsn(req.getRisn());
                riResultDAO.saveRiSrcResult(session, riSrcResult);
            } else {
                RiResult riResult = new RiResult();
                copyProperties(receiverResult, riResult);
                riResult.setRisn(req.getRisn());
            riResultDAO.saveRiResult(session, riResult);
            }
            riResultDAO.saveRiNumResult(session, riNumResult);

            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        RICriteriaRecordDTO dto = new RICriteriaRecordDTO();
        copyProperties(receiverResult, dto);
        copyProperties(riNumResult, dto);
        dto.setAttachmentGrp(receiverResult.getInstAttachmentGrp());
        dto.setInstMtsn(receiverResult.getBlankInstMtsn());
        dto.setCritDesc(receiverResult.getBlankCritDesc());

        List<RICriteriaRecordDTO> critList = new ArrayList<>();
        critList.add(dto);
        response.setRiCriteriaRecords(critList);

        return response;
    }

    @Transactional
    public RICriteriaListResponseDTO addCritToInspection(RICriteriaInsertRequestDTO req) throws Throwable {
        Session session = sessionFactory.getCurrentSession();
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        String businessUnit = req.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        InspectionPlanDTO dto = new InspectionPlanDTO();
        RiCommCrit newCrit = req.getCommonCriteria();
        RiCriteria newSpecCrit = req.getSpecificCriteria();
        if(!isNull(newSpecCrit)) {
            copyProperties(newSpecCrit, dto, PropertyHelper.getNullPropertyNames(newSpecCrit));
            dto.setCritType("S");
        } else {
            copyProperties(newCrit, dto, PropertyHelper.getNullPropertyNames(newCrit));
            dto.setCritType("I");
        }

        // get riSetup
        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);

        RiRecord riRecord = receivingDAO.getRiRecord(session, businessUnit, req.getRisn(), null);
        List<RiTransact> transactList = receivingDAO.getRiTransactListMBUEnabled(session, riRecord.getReceiverNum(), buList);

        String busUnit;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            busUnit = gBusinessUnit.getParentBu();
        } else {
            busUnit = gBusinessUnit.getBusinessUnit();
        }
        RiMaster riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "S");

        List<RICriteriaRecordDTO> recList = new ArrayList<>();

        long ordCnt = receivingDAO.getMaxCritCodeOrder(session, req.getRisn(), req.getBusinessUnit(), "S".equals(riRecord.getInspOrigin())) + 10;

        ReceiverResult receiverResult;

        if ("S".equals(riRecord.getInspOrigin())) {
            receiverResult = new RiSrcResult();
        } else {
            receiverResult = new RiResult();
        }

        receiverResult.setFaiComplete("F");
        receiverResult.setIntCritType("N");
        receiverResult.setResultAttachmentGrp(0L);
        receiverResult.setRevision(1L);
        if(!isNull(newSpecCrit)) {
            receiverResult.setCritType("S");
            receiverResult.setCritSn(!isNull(req.getSpecificCriteria().getCritSn()) ? req.getSpecificCriteria().getCritSn() : 0L);
        } else {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
            List<RICriteriaRecordDTO> riCriteriaRecordList = receivingDAO.getRiCriteriaRecords(businessUnitList, req.getRisn(), "T".equals(riSetup.getReqCritApproval()), riRecord.getInspOrigin());
            receiverResult.setCritType("I");
            long critSn = !isNull(req.getCommonCriteria().getCritSn()) ? req.getCommonCriteria().getCritSn() : 0L;
            String critCode = req.getCommonCriteria().getCritCode();
            for(RICriteriaRecordDTO critRecord : riCriteriaRecordList) {
                if (critCode.equals(critRecord.getCritCode()) && critRecord.getCritSn() >= critSn) {
                    critSn = critRecord.getCritSn() + 1L;
                }
            }
            receiverResult.setCritSn(critSn);
            dto.setCritSn(critSn);
        }

        List<RiNumResult> numList = new ArrayList<>();

        boolean doSave = true;
        addCriteriaRows(session, doSave, receiverResult, numList, riRecord, riSetup, riMaster, ordCnt, dto, transactList, buList, false, false);

        for(RiNumResult numRes : numList) {
            RICriteriaRecordDTO critRec = new RICriteriaRecordDTO();
            copyProperties(receiverResult, critRec);

            critRec.setSerialNum(numRes.getSerialNum());
            critRec.setPiece(numRes.getPiece());
            critRec.setMeasure(numRes.getMeasure());
            critRec.setSpecMin(dto.getSpecMin());
            critRec.setTarget(dto.getTarget());
            critRec.setSpecMax(dto.getSpecMax());
            critRec.setUnits2(dto.getUnits2());
            critRec.setMinDecimalPrecision(dto.getMinDecimalPrecision());
            critRec.setPreloadQtyType(dto.getPreloadQtyType());
            critRec.setNumberRowsPerPiece(dto.getNumberRowsPerPiece());
            critRec.setMeasurementType(numRes.getMeasurementType());
            critRec.setActionCode(numRes.getActionCode());
            critRec.setFindingCode(numRes.getFindingCode());
            critRec.setRiNumResultPk(numRes.getRiNumResultPk());
            critRec.setNumCritType(numRes.getCritType());
            critRec.setCritDesc(dto.getCritDesc());
            critRec.setCritSn(!isNull(dto.getCritSn()) ? dto.getCritSn() : 0L);
            critRec.setNumResultSn(numRes.getNumResultSn());
            critRec.setInstMtsn(dto.getInstMtsn());
            critRec.setMachineDataTestName(dto.getMachineDataTestName());
            critRec.setMachineCapable(dto.getMachineCapable());
            critRec.setMachineDataDeviceId(dto.getMachineDataDeviceId());
            critRec.setMachineDataRetrievalMethod(dto.getMachineDataRetrievalMethod());
            critRec.setGdtPrimary(dto.getGdtPrimary());
            critRec.setGdtDescription(dto.getGdtDescription());
            critRec.setPositiveTolerance(dto.getPositiveTolerance());
            critRec.setNegativeTolerance(dto.getNegativeTolerance());
            critRec.setBilateralTolerance(dto.getBilateralTolerance());
            recList.add(critRec);
        }

        response.setRiCriteriaRecords(recList);
        return response;
    }

    private void removeHiddenCriteria(List<InspectionPlanDTO> riCriteriaList) throws Exception {
        System.out.println("===============> CriteriaList from removeHiddenCriteria  <========================="+riCriteriaList.size());
        for(Iterator<InspectionPlanDTO> iterator = riCriteriaList.iterator(); iterator.hasNext(); ){
            InspectionPlanDTO riCriteria = iterator.next();
            if("H".equals(riCriteria.getCritType())) {
                iterator.remove();
            }
        }
    }

    public SuccessDTO deleteCriteria(RIDeleteCriteriaRequestDTO req) throws Throwable {
        SuccessDTO response = new SuccessDTO();

        RiResult riResult ;
        RiSrcResult riSrcResult;
        ReceiverResult receiverResult;

        if ("S".equals(req.getInspOrigin())) {
            riSrcResult = riResultDAO.getRiSrcResult(req.getRiResultPk());
            receiverResult = new RiSrcResult();
            copyProperties(riSrcResult, receiverResult);
        } else {
            riResult = riResultDAO.getRiResult(req.getRiResultPk());
            receiverResult = new RiResult();
            copyProperties(riResult, receiverResult);
        }

        if(receiverResult == null) {
            //already gone
            response.setSuccess(true);
            return response;
        }
        String critType = receiverResult.getCritType();
        if(!"I".equals(critType) && !"X".equals(critType)) {
            response.setMessage("ONLY_INSERT_CRIT_CAN_DELETE");
            return response;
        }

        if(req.isDeleteCriteria()) {
            // remove entire criteria and all num
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if(!"X".equals(critType) || ("X".equals(critType) && receiverResult.getCritSn() > 0)) {
                    int cnt = riResultDAO.deleteNumResults(session, req.getBusinessUnit(), receiverResult.getCritCode(), receiverResult.getCritSn(), userInfo.getLoginId());
                    if(cnt < 1) {
                        response.setMessage("NO_MEASURE_ROWS_FOUND");
                    }
                }
                riResultDAO.deleteRiResult(session, receiverResult, userInfo.getLoginId(), req.getInspOrigin());
                tx.commit();
                response.setSuccess(true);
            } catch (Throwable e) {
                if(tx != null) {
                    tx.rollback();
                }
                throw (e);
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        } else {
            // just remove a ri_num_result entry
            RiNumResult riNumResult = riResultDAO.getRiNumResult(req.getRiNumResultPk());
            if(riNumResult == null) {
                response.setSuccess(false);
                return response;
            }
            riNumResult.setRStatus("I");
            riResultDAO.updateRiNumResult(riNumResult, userInfo.getLoginId());

            response.setSuccess(true);
        }
        return response;
    }

    @Transactional
    public RIFirstArticleResponseDTO getRiFirstArticle(RICriteriaAuxRequestDTO req) {
        RIFirstArticleResponseDTO response = new RIFirstArticleResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        String businessUnit = req.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        String busUnit;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            busUnit = gBusinessUnit.getParentBu();
        } else {
            busUnit = gBusinessUnit.getBusinessUnit();
        }

        RiFirstArticle fa = riFirstArticleDAO.getRiFirstArticle(session, req.getRisn(), busUnit);
        if(fa != null) {
            response.setRiFirstArticle(fa);

            List<RiFirstArticleTransact> tlist = riFirstArticleDAO.getRiFirstArticleTransacts(session, fa.getRiFirstArticleId(), fa.getBusinessUnit());
            response.setRiFaTrans(tlist);
        }

        return response;
    }

    @Transactional
    public RIFirstArticleResponseDTO saveRiFirstArticle(RIFirstArticleRequestDTO req) throws Throwable {
        RIFirstArticleResponseDTO response = new RIFirstArticleResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        RiFirstArticle fa = req.getRiFirstArticle();
        fa.setBusinessUnit(req.getBusinessUnit());
        fa.setRisn(req.getRisn());
        if(req.isScopeMemoChanged()) {
            long mtsn = memosDAO.updateMemo(session, "RI", req.getScopeMemoText(), req.getBusinessUnit(), fa.getFaiScopeMtsn());
            fa.setFaiScopeMtsn(mtsn);
        }
        fa = riFirstArticleDAO.saveRiFirstArticle(session, fa);
        response.setRiFirstArticle(fa);

        List<RiFirstArticleTransact> tlist = req.getRiFaTrans();
        if(tlist != null) {
            for(RiFirstArticleTransact t : tlist) {
                t.setRiFirstArticleId(fa.getRiFirstArticleId());
                t.setBusinessUnit(fa.getBusinessUnit());
            }
            riFirstArticleDAO.saveRiFirstArticleTransacts(session, tlist);
            response.setRiFaTrans(tlist);
        }

        return response;
    }

    @Transactional
    public RiNcHistoryResponseDTO getRiNcHistory(RiNcHistoryRequestDTO req) {
        RiNcHistoryResponseDTO response = new RiNcHistoryResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
        List<RiRecord> rirecs = receivingDAO.getRiRecordsByPart(session, buList, req.getPartNumber());
        response.setRiRecords(rirecs);
        FindFormNCRequestDTO ncFind = new FindFormNCRequestDTO();
        ncFind.setPartNumber(req.getPartNumber());
        ncFind.setShowLimitedRecord(req.isShowLimitedRecord());
        if(!req.isShowLimitedRecord()) {
            ncFind.setNcStatus("CLS");
        }
        response.setNonconform(nonconformanceDAO.getNonconformanceList(session, ncFind, buList, true));

        return response;
    }

    private Map<String, GOperationStatus> getOpStatusMap(List<GOperationStatus> list) {
        Map<String, GOperationStatus> opStatMap = new HashMap<>();
        if(list != null) {
            for(GOperationStatus opStat : list) {
                opStatMap.put(opStat.getStatusCode(), opStat);
            }
        }

        return opStatMap;
    }

    private Map<String, String[]> validateRiResult(Session session, RiSetup riSetup, RiRecord riRecord, List<String> buList, RiResultSaveRequestDTO req, boolean isFromInterface, boolean isFromSkipRiInspect) throws Throwable {
        ResultAndMessage resultPair;

        boolean isFromNC = !isNull(req.getIsFromNC()) && req.getIsFromNC();
        List<String> acceptedWarnings = req.getUserAcceptedWarnings();
        boolean userAcceptedAllWarning = !isNull(req.getUserAcceptedAllWarnings()) && req.getUserAcceptedAllWarnings();
        Map<String, String[]> fails = userAcceptedAllWarning ? new HashMap(): validateRiRecord(session, riRecord, riSetup, acceptedWarnings, isFromNC, isFromInterface);
        List<GOperationStatus> opStatList = null;
        Map<String, GOperationStatus> opStatMap = null;
        List<RiResult> resList = null;
        List<RiSrcResult> resSrcList = null;
        // inspect attachment?
        if("T".equals(riSetup.getReqInspectorAttach()) && !userAcceptedAllWarning && !isFromInterface && !isFromSkipRiInspect) {
            resultPair = new ResultAndMessage();
            long attachGroup = riRecord.getAttachmentGrp();
            if(attachGroup == 0) {
                resultPair.setIsSuccessful(false);
                resultPair.setMessage("REQ_ONE_ATTACHMENT");
            } else {
                //get group count?
                resultPair.setIsSuccessful(true);
            }

            addThisFailure(fails, resultPair, ValidationType.Validation, "attachmentGrp", acceptedWarnings);
        }

        //Location Code
        if(!"N".equals(riSetup.getLocationValidate()) && !userAcceptedAllWarning) {
            resultPair = new ResultAndMessage();
            ValidationType validationType = ValidationType.Off;
            validationType = ValidationType.fromString(riSetup.getLocationAcceptValidate());
            String locationAccept = req.getRiRecord() != null ? req.getRiRecord().getLocationAccept() : null;
            resultPair = validationService.validateLocation(session, locationAccept, req.getBusinessUnit(), validationType, EnumTypes.MODULE_NAME.RI, "F", null);
            addThisFailure(fails, resultPair, validationType , "acceptanceLocation", acceptedWarnings);
        }

        // inspector remarks?
        if(("P".equals(riSetup.getReqInspectorRemarks()) || "M".equals(riSetup.getReqInspectorRemarks())) && !userAcceptedAllWarning && !isFromInterface && !isFromSkipRiInspect) {
            resultPair = new ResultAndMessage();
            long mtsn = !isNull(riRecord.getLotResultMtsn()) ? riRecord.getLotResultMtsn() : 0;
            String memoText = req.getInspectorMemoText();
            boolean changed = req.isInspectorMemoChanged();
            if(changed && StringUtils.isEmpty(memoText)) {
                resultPair.setIsSuccessful(false);
            } else if(!changed && mtsn == 0) {
                resultPair.setIsSuccessful(false);
            } else {
                resultPair.setIsSuccessful(true);
            }
            if(!resultPair.isIsSuccessful()) {
                if("P".equals(riSetup.getReqInspectorRemarks())) {
                    resultPair.setMessage("INSPECT_REMARKS_HARD");
                    addThisFailure(fails, resultPair, ValidationType.Validation, "lotResult", acceptedWarnings);
                } else {
                    resultPair.setMessage("INSPECT_REMARKS_SOFT");
                    addThisFailure(fails, resultPair, ValidationType.Lookup, "lotResult", acceptedWarnings);
                }
            }
        }

        // open NC hold?
        if(("T".equals(riSetup.getHoldOpenInMrb()) && !isNull(riRecord.getQtyMrb()) &&  BigDecimal.ZERO.compareTo(riRecord.getQtyMrb()) < 0) && !userAcceptedAllWarning) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_OPEN_NC_QTY");
            addThisFailure(fails, resultPair, ValidationType.Validation, "qtyMrb", acceptedWarnings);
        }
        // complete without NC
        if("T".equals(riSetup.getPreventCompleteWoNc()) && !userAcceptedAllWarning) {

            if("S".equals(riRecord.getInspOrigin())) {
                if(resSrcList == null) {
                    resSrcList = riResultDAO.getRiSrcResultList(session, req.getBusinessUnit(), req.getRisn());
                }

                if (resSrcList != null) {
                    for (RiSrcResult riSrcResult : resSrcList) {
                        if (!isNull(riSrcResult.getFailQty()) && BigDecimal.ZERO.compareTo(riSrcResult.getFailQty()) < 0
                                && (riSrcResult.getChildNcsn() == null || riSrcResult.getChildNcsn() == 0)) {
                            resultPair = new ResultAndMessage();
                            resultPair.setIsSuccessful(false);
                            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT");
                            addThisFailure(fails, resultPair, ValidationType.Validation, riSrcResult.getCritCode(), acceptedWarnings);
                        }
                    }
                }
            } else {
                if(resList == null) {
                    resList = riResultDAO.getRiResultList(session, req.getBusinessUnit(), req.getRisn());
                }

                if (resList != null) {
                    for (RiResult riResult : resList) {
                        if (!isNull(riResult.getFailQty()) && BigDecimal.ZERO.compareTo(riResult.getFailQty()) < 0
                                && (riResult.getChildNcsn() == null || riResult.getChildNcsn() == 0)) {
                            resultPair = new ResultAndMessage();
                            resultPair.setIsSuccessful(false);
                            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT");
                            addThisFailure(fails, resultPair, ValidationType.Validation, riResult.getCritCode(), acceptedWarnings);
                        }
                    }
                }
            }

        }
        // results complete?
        if("T".equals(riSetup.getStatusRequired()) && !userAcceptedAllWarning) {
            if(opStatList == null) {
                opStatList = gOperationStatusDAO.getOperationStatusList(session, buList, "RI");
                opStatMap = getOpStatusMap(opStatList);
            }
            if("S".equals(riRecord.getInspOrigin())) {
                if(resSrcList == null) {
                    resSrcList = riResultDAO.getRiSrcResultList(session, req.getBusinessUnit(), req.getRisn());
                }
                if (resSrcList != null) {
                    for(RiSrcResult riSrcResult : resSrcList) {
                        String opStat = riSrcResult.getOperationStatus();
                        if(StringUtils.isEmpty(opStat)) {
                            resultPair = new ResultAndMessage();
                            resultPair.setIsSuccessful(false);
                            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS");
                            addThisFailure(fails, resultPair, ValidationType.Validation, riSrcResult.getCritCode(), acceptedWarnings);
                            continue;
                        }
                        checkValidityofOpStatus(riSrcResult.getOperationStatus(),riSrcResult.getCritCode(),opStatMap,fails,acceptedWarnings);

                    }
                }
            } else {
                if(resList == null) {
                    resList = riResultDAO.getRiResultList(session, req.getBusinessUnit(), req.getRisn());
                }
                if (resList != null) {
                    for(RiResult riResult : resList) {
                        String opStat = riResult.getOperationStatus();
                        if(StringUtils.isEmpty(opStat)) {
                            resultPair = new ResultAndMessage();
                            resultPair.setIsSuccessful(false);
                            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS");
                            addThisFailure(fails, resultPair, ValidationType.Validation, riResult.getCritCode(), acceptedWarnings);
                            continue;
                        }
                        checkValidityofOpStatus(riResult.getOperationStatus(),riResult.getCritCode(),opStatMap,fails,acceptedWarnings);

                    }
                }
            }

        }

        // viewed purchasing details?
        if((!"D".equals(riSetup.getActivatePurchDetail()) && !"T".equals(riRecord.getPurchDetailViewed())) && !userAcceptedAllWarning) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);

            if("R".equals(riSetup.getActivatePurchDetail())) {
                if("P".equals(riSetup.getPoInspRequiredValidate())) {
                    resultPair.setMessage("PURCHASING_DETAIL_ERR");
                    addThisFailure(fails, resultPair, ValidationType.Validation, "purchDetailViewed", acceptedWarnings);
                } else if("M".equals(riSetup.getPoInspRequiredValidate())) {
                    resultPair.setMessage("PURCHASING_DETAIL_WARN");
                    addThisFailure(fails, resultPair, ValidationType.Lookup, "purchDetailViewed", acceptedWarnings);
                }
            }
//            } else {
//                resultPair.setMessage("PURCHASING_DETAIL_WARN");
//                addThisFailure(fails, resultPair, ValidationType.Lookup, "purchDetailViewed", acceptedWarnings);
//            }
        }

        if("T".equals(riSetup.getReqApprPriorComplete()) && (isNullorEmpty(riRecord.getRiApproved()) || "F".equals(riRecord.getRiApproved()))) {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("RECORD_REQUIRES_APPROVAL");
            addThisFailure(fails, resultPair, ValidationType.Validation, "reqApprPriorComplete", acceptedWarnings);
        }

        //RI criteria validation
        List<RICriteriaRecordDTO> riCriteriaRecordList = receivingDAO.getRiCriteriaRecords(buList, riRecord.getRisn(), "T".equals(riSetup.getReqCritApproval()), riRecord.getInspOrigin());
        Set<String> processed = new HashSet<>();
        RICriteriaRecordDTO first = ((riCriteriaRecordList == null || riCriteriaRecordList.isEmpty()) ? null : riCriteriaRecordList.get(0));
        while(first != null) {
            first = null;
            List<RICriteriaRecordDTO> critData = new ArrayList<>();
            List<RICriteriaRecordDTO> validationData = new ArrayList<>();
            // find unprocessed and pull the set for the next unprocessed
            for(RICriteriaRecordDTO item : riCriteriaRecordList) {
                if (processed.contains(item.getCritCode() + ":" + item.getCritSn())) {
                    continue;
                }
                getMemoTextOfCriteria(item, session);

                first = (first == null ? item : first);

                if (StringUtils.equals(first.getCritCode(), item.getCritCode()) && StringUtils.equals(first.getOriginatingBusinessUnit(), item.getOriginatingBusinessUnit()) && TipUtils.longEqual(first.getCritSn(), item.getCritSn())) {
                    critData.add(item);
                    if (!"X".equals(item.getCritType())) {
                        validationData.add(item);
                    }
                }
            }
            if(first == null) {
                break;
            }

            processed.add(first.getCritCode() + ":" + first.getCritSn());

            if(!"X".equals(first.getCritType())) {
                validateCriteriaList(validationData, buList, riSetup, riRecord, req.getUserAcceptedWarnings(), fails, true);
            }

        }
        return fails;
    }

    private void checkValidityofOpStatus(String operationStatus, String critCode, Map<String, GOperationStatus> opStatMap, Map<String, String[]> fails,
                                         List<String> acceptedWarnings) {

        ResultAndMessage resultPair;
        GOperationStatus gOpStat = opStatMap.get(operationStatus);
        if(!isNull(gOpStat)) {


            if(!"T".equals(gOpStat.getRiComplete())) {
                resultPair = new ResultAndMessage();
                resultPair.setIsSuccessful(false);
                resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_INVALID_CRIT_STATUS");
                addThisFailure(fails, resultPair, ValidationType.Validation, critCode, acceptedWarnings);
            }
        } else {
            resultPair = new ResultAndMessage();
            resultPair.setIsSuccessful(false);
            resultPair.setMessage("CANNOT_COMPLETE_INSP_WITH_INVALID_CRIT_STATUS");
            addThisFailure(fails, resultPair, ValidationType.Validation, critCode, acceptedWarnings);
        }
    }

    private void saveRiTransactList(Session session, RiRecord riRecord, List<RiTransact> tlist) {
        for(RiTransact t : tlist) {
            if(t.getRiTransactPk() != 0) {
                RiTransact exist = riTransactDAO.getRiTransact(session, t.getRiTransactPk());
                // has it changed? compare
                if(!t.equals(exist)) {
                    t.setWhoResp(userInfo.getLoginId());
                    // in case an edit comes in with lower revision set to current revision so hist is updated.
                    t.setRevision(exist.getRevision());
                    riTransactDAO.saveRiTransact(session, t);
                }
            } else {
                t.setWhoResp(userInfo.getLoginId());
                t.setReceiverNum(riRecord.getReceiverNum());
                t.setBusinessUnit(riRecord.getBusinessUnit());
                riTransactDAO.saveRiTransact(session, t);
            }
        }
    }

    private void saveRiTransactListFromNc(Session session, List<RiTransact> tlist) {
        for(RiTransact t : tlist) {
            if(t.getRiTransactPk() > 0) {
                t.setRevision(t.getRevision() + 1);
                t.setDateTransact(utilDAO.getCurrentUTCDate());
                t.setWhoResp(userInfo.getLoginId());
                riTransactDAO.saveRiTransact(session, t);
            }
        }
    }

    @Transactional
    public RiResultSaveResponseDTO saveRiResult(RiResultSaveRequestDTO req) throws Throwable {
        RiResultSaveResponseDTO response = new RiResultSaveResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        RiSetup riSetup = riSetupDAO.getSiConfig(session, req.getBusinessUnit());

        RiRecord existRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        if(isNull(existRecord)) {
            existRecord = new RiRecord();
        }

        RiRecord riRecord = req.getRiRecord();
//        if(riRecord.getAttachmentGrp() == 0) {
//            riRecord.setAttachmentGrp(existRecord.getAttachmentGrp());
//        }
        riRecord.setAttachmentGrp(req.getRiRecord().getAttachmentGrp());

        String businessUnit = req.getBusinessUnit();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);

        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        String busUnit;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            busUnit = gBusinessUnit.getParentBu();
        } else {
            busUnit = gBusinessUnit.getBusinessUnit();
        }

        // validate
        if(req.isCompleteInspection()) {

            Map<String, String[]> fails = validateRiResult(session, riSetup, riRecord, buList, req, false, false);
            if(fails.size() > 0) {
                String tempMessage = new ObjectMapper().writeValueAsString(fails);
                response.setMessage(tempMessage.trim());
                //need to continue to save if ri qtys being updated from nc, just dont close
                if(!req.isUpdatedQtyFromNc()){
                    return response;
                }
            }
        }
        // save memo, if needed
        if(req.isInspectorMemoChanged()) {
            long mtsn = memosDAO.updateMemo(session, "RI", req.getInspectorMemoText(), businessUnit, !isNull(riRecord.getLotResultMtsn()) ? riRecord.getLotResultMtsn() : 0);
            riRecord.setLotResultMtsn(mtsn);
        }

        //Save riRecord
        Date now = dateUtils.getCurrentUTCDate();

        //mark approved
        if(req.isApprovalToggle()) {
            if(isNullorEmpty(riRecord.getRiApproved()) || "F".equals(riRecord.getRiApproved())) {
                riRecord.setApprovedBy(userInfo.getLoginId());
                riRecord.setDateApproved(now);
                riRecord.setRiApproved("T");
            } else {
                riRecord.setApprovedBy(null);
                riRecord.setDateApproved(null);
                riRecord.setRiApproved("F");
            }
        }

        //dont close if validation error but continue save so qty gets updated
        if(req.isCompleteInspection() && isNullorEmpty(response.getMessage())) {
            riRecord.setInspBy(userInfo.getLoginId());
            riRecord.setDateCompleted(now);
            riRecord.setInspStatus("C"); //Completed
            riRecord.setDateModified(now);
            if("S".equals(riRecord.getInspOrigin())) {
                riRecord.setSrcRmainQtyAcpt(riRecord.getLotQty());
                if(riRecord.getOrigLotQty() == null) {
                    riRecord.setOrigLotQty(BigDecimal.ZERO);
                }
                if(riRecord.getSrcTotalQtyRcvd() == null) {
                    riRecord.setSrcTotalQtyRcvd(BigDecimal.ZERO);
                }
            }
            updateInventoryOnInspectionComplete(riRecord, req.getTransactList(), businessUnit);
            insertToolUsageForRI(riRecord, req);
        }
        riRecord.setWhoModified(userInfo.getLoginId());
        if("T".equals(riRecord.getFromHost())  && !"D365".equals(riRecord.getHostMrpType())) {
            riRecord.setHostInspId(riRecord.getHostInspId() == null ? 1L : riRecord.getHostInspId() + 1);
        }
        session.clear();
        receivingDAO.saveRiRecord(session, riRecord);
        response.setRiRecord(riRecord);

        // save riTransacts
        List<RiTransact> tlist = req.getTransactList();
        List<RiTransactDTO> oldRiTransactList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getLotNumber(), buList);

        if(tlist != null && !tlist.isEmpty()) {
            saveRiTransactList(session, riRecord, req.getTransactList());
        }
        response.setTransactList(tlist);
        if("C".equals(riRecord.getInspStatus())) {
            nonconformanceService.processRIRecordTraceableConfigurationUpdate(riRecord, session);
        }
        // save firstArticle
        RiFirstArticle fa = req.getRiFirstArticle();
        if(fa != null) {
            if(fa.getRiFirstArticlePk() == 0) {
                fa.setBusinessUnit(busUnit);
                fa.setOriginatingBusinessUnit(businessUnit);
                fa.setRisn(req.getRisn());
                if("T".equals(fa.getFaiComplete())) {
                    fa.setCompletedBy(userInfo.getLoginId());
                    fa.setDateCompleted(now);
                }
                fa.setFirstDate(now);
                fa.setDateModified(now);
                fa.setWhoModified(userInfo.getLoginId());
            }
            if(req.isFaiScopeMemoChanged()) {
                long mtsn = memosDAO.updateMemo(session, "RI", req.getFaiScopeMemoText(), req.getBusinessUnit(), 0L);
                fa.setFaiScopeMtsn(mtsn);
            }
            fa = riFirstArticleDAO.saveRiFirstArticle(session, fa);
            response.setRiFirstArticle(fa);

            // save faTransacts
            List<RiFirstArticleTransact> fatlist = req.getFaTransList();
            if(fatlist != null && !fatlist.isEmpty()) {
                //Checking if duplicate fa transact exist in db before inserting (Temporary solution for 40538)
                List<RiFirstArticleTransact> savedTransacts = riFirstArticleDAO.getRiFirstArticleTransacts(session, fa.getRiFirstArticleId(), fa.getBusinessUnit());
                savedTransacts = savedTransacts.stream().filter(trans -> trans.getRevision() == fatlist.get(0).getRevision()).collect(Collectors.toList());
                if (savedTransacts.size() == 0) {
                    //Inserting only the first record to avoid duplicate insertion (Temporary solution for 40538)
                    fatlist.get(0).setRiFirstArticleId(fa.getRiFirstArticleId());
                    fatlist.get(0).setBusinessUnit(fa.getBusinessUnit());
                    riFirstArticleDAO.saveRiFirstArticleTransacts(session, fatlist.subList(0, 1));
                    response.setFaTransactList(fatlist);
                }
            }
        }
        // skip lot check/process
        boolean resetSkipLot = false;
        RiMaster riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "S");

        if(riMaster != null) {
            if(req.isCompleteInspection()) {
                if(!isNull(riMaster.getSkipFrequency()) && !isNull(riMaster.getLotsSkipped()) && riMaster.getSkipFrequency() > 0 && riMaster.getLotsSkipped() >= riMaster.getSkipFrequency()){
                    resetSkipLot = true;
                }
                else if("T".equals(riSetup.getSkipLotReject()) && req.getRiRecord().getQtyRejected() != null && BigDecimal.ZERO.compareTo(req.getRiRecord().getQtyRejected()) < 0) {
                    resetSkipLot = true;
                }
                else if("T".equals(riSetup.getSkipLotScrap()) && req.getRiRecord().getQtyScrap() != null && BigDecimal.ZERO.compareTo(req.getRiRecord().getQtyScrap()) < 0) {
                    resetSkipLot = true;
                }
            }

            if(req.isCompleteInspection() && resetSkipLot) {
                riMaster.setLotsSkipped(0L);
                riMaster.setLastInspection(now);
    //            riMaster.setQualLotsCompl(0L);  DDD: Commented per JMW's message "Lots skipped resets for NC as well as a prompted skip. Qual lots only resets via NC"
                session.save(riMaster);
            } else if(req.isCompleteInspection()){
                if("T".equals(riSetup.getSkipactive()) &&
                        "R".equals(riRecord.getInspOrigin()) &&
                        "T".equals(riMaster.getUseAsSkipLot()) &&
                        !isNull(riMaster.getQualLotsReq()) &&
                        riMaster.getQualLotsReq() > 0) {
                    long qlotComplete = !isNull(riMaster.getQualLotsCompl()) ? riMaster.getQualLotsCompl() : 0L;
                    if(qlotComplete <  riMaster.getQualLotsReq()) {
                        riMaster.setQualLotsCompl(qlotComplete + 1);
                    }
                }
                riMaster.setLastInspection(now);
                session.save(riMaster);
            }
        }

        // first receipt?
        if("T".equals(riSetup.getFirstReceipt()) && "F".equals(riRecord.getIitype())) {
            // we are first receipt and we handle first receipt, get master record
            riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "F");

            // see if I already have a first receipt
            if(riMaster != null) {
                riMaster.setUseAsFirstRcpt("T");
                riMaster.setForceFOnNextR("F");
                riMaster.setFrstRcptRev(!isNull(riMaster.getFrstRcptRev()) ? riMaster.getFrstRcptRev() + 1 : 1);
                riMaster.setFrstRcptWhoMod(this.userInfo.getLoginId());
                riMaster.setFrstRcptDateMod(now);
            } else {
                String keyRel = riSetup.getFirstRcptKeyRel();
                riMaster = new RiMaster();
                riMaster.setRStatus("A");
                riMaster.setFrstRcptRev(1L);
                riMaster.setFrstRcptWhoMod(this.userInfo.getLoginId());
                riMaster.setFrstRcptDateMod(now);
                riMaster.setUseAsFirstRcpt("T");
                riMaster.setUseAsSkipLot("F");
                riMaster.setAllowSkipLotTmpl("F");
                riMaster.setBusinessUnit(busUnit);
                riMaster.setForceFOnNextR("F");
                riMaster.setPartFamily(riSetup.getDfltKeyRelVal());
                if(StringUtils.isNotEmpty(riRecord.getPartNumber())) {
                    riMaster.setPartNumber(riRecord.getPartNumber());
                }
                if("T".equals(riSetup.getIgnorePartRev())) {
                    riMaster.setPartRevision(riSetup.getSubstPartRev());
                } else {
                    riMaster.setPartRevision(riRecord.getPartRevision());
                }
                switch(keyRel) {
                    case "S":
                        riMaster.setSupplier(riRecord.getSupplier());
                        if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                            riMaster.setSiteCode(riRecord.getSiteCode());
                        } else {
                            riMaster.setSiteCode(riSetup.getDfltKeyRelVal());
                        }
                        riMaster.setManufacturer(riSetup.getDfltKeyRelVal());
                        break;
                    case "M":
                        riMaster.setSupplier(riSetup.getDfltKeyRelVal());
                        riMaster.setSiteCode(riSetup.getDfltKeyRelVal());
                        riMaster.setManufacturer(riRecord.getManufacturer());
                        break;
                    case "B":
                        riMaster.setSupplier(riRecord.getSupplier());
                        if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())) {
                            riMaster.setSiteCode(riRecord.getSiteCode());
                        } else {
                            riMaster.setSiteCode(riSetup.getDfltKeyRelVal());
                        }
                        riMaster.setManufacturer(riRecord.getManufacturer());
                        break;
                    default:
                        // should never get here
                        break;
                }
            }
            if (!isNull(fa)) {
                riMaster.setFirstDate(fa.getFirstDate());
            }
            if(isNullorEmpty(riMaster.getManufacturer())) {
                riMaster.setManufacturer("N/A");
            }
            riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId());
        }

        if (MRP_TYPE.DELTEK.getValue().equals(req.getRiRecord().getHostMrpType())) {
            saveGHostTransDeltek(req.getRiRecord(), req.getTransactList(), existRecord);
        } else {
            saveGHostTrans(req.getRiRecord(), req.getTransactList(), oldRiTransactList, existRecord); // !:
        }

        return response;
    }

    @Transactional
    public SelectSiRecordResponseDTO getSiRecordsByPOWithRemainingQty(SelectSiRecordRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        SelectSiRecordResponseDTO response = new SelectSiRecordResponseDTO();
        response.setSiRecordList(receivingDAO.getSiRecordsByPOWithRemainingQty(session, req.getBusinessUnit(), req.getPoNumber(), req.getReleaseNum(), req.getLineNumber()));
        return response;
    }

    @Transactional
    public RITransactListResponseDTO splitRiTransact(RITransactSplitRequestDTO req) throws Exception {
        RITransactListResponseDTO response = new RITransactListResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        if(riRecord == null) {
            response.setMessage("RI_RECORD_NOT_FOUND");
            return response;
        }
        if("T".equals(riRecord.getIsSerialized())) {
            response.setMessage("SERIALIZED_NOT_SPLIT");
            return response;
        }

        RiTransact sourceTransact = riTransactDAO.getRiTransact(session, req.getSourceTransact().getRiTransactPk());
        if(sourceTransact == null || sourceTransact.getQtySn() == null || !"O".equals(sourceTransact.getAction())) {
            response.setMessage("RI_TRANSACT_NOT_FOUND");
            return response;
        }

        BigDecimal splitQty = req.getSplitAmount().setScale(4, RoundingMode.HALF_UP);
        if(splitQty.compareTo(sourceTransact.getQtySn()) >= 0) {
            response.setMessage("TRACEABLE_SPLIT_ERR");
            return response;
        }

        BigDecimal newSourceValue = sourceTransact.getQtySn().subtract(splitQty);

        RiTransact newTransact = new RiTransact();
        String[] ignore = {"riTransactPk", "riTransactSn", "qtySn", "revision", "dateTransact", "riNcsn"};

        copyProperties(sourceTransact, newTransact, ignore);
        newTransact.setRevision(1L);
        newTransact.setQtySn(splitQty);
        newTransact.setDateTransact(dateUtils.getCurrentUTCDate());
        newTransact.setWhoResp(userInfo.getLoginId());

        String businessUnit = req.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(session, businessUnit);
        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);

        if("T".equals(riSetup.getAllowAutoGenTraceCode())) {
            GProgramCode program = programDAO.getProgram(riRecord.getProgramCode(), buList);
            boolean proceed = true;
            if(!isNull(program) && !"T".equals(program.getUseAutogenTraceInRi())) {
                proceed = false;
            }
            if(proceed) {
                if ("L".equals(riSetup.getTraceCodeMethod())) {
                    List<String> businessUnits = new ArrayList<>();
                    businessUnits.add(riRecord.getBusinessUnit());
                    List<RiTransactDTO> oldList = receivingDAO.getOldRiTransactList(session, riRecord.getReceiverNum(), businessUnits);
                    long latestLongTraceCode = getLatestLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), oldList);
                    newTransact.setTraceCode(generateLongTraceCode(riRecord.getReceiverNum(), riRecord.getBusinessUnit(), latestLongTraceCode));
                } else {
                    Long latestShortTraceCode = parseShortTraceCode(riSetup.getLastShortValueUsed());
                    if(isNull(latestShortTraceCode)) {
                        latestShortTraceCode = 0L;
                    }
                    latestShortTraceCode = (latestShortTraceCode + 1) % (26 * 26 * 26 * 26 * 26); // wrap around five base-26 (A-Z) digits
                    newTransact.setTraceCode(generateShortTraceCode(latestShortTraceCode));
                    riSetup.setLastShortValueUsed(generateShortTraceCode(latestShortTraceCode));
                    session.saveOrUpdate(riSetup);
                }
            }
        }

        riTransactDAO.saveRiTransact(session, newTransact);

        sourceTransact.setQtySn(newSourceValue);
        riTransactDAO.saveRiTransact(session, sourceTransact);
        session.flush();

        List<RiTransactDTO> list = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), buList);

        response.setTransactList(list);

        return response;
    }

    @Transactional
    public RIPurchaseDetailResponseDTO getPurchaseDetail(RICriteriaAuxRequestDTO req) throws Exception {
        RIPurchaseDetailResponseDTO response = new RIPurchaseDetailResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);

        List<RiClauseDTO> clauseList = receivingDAO.getClauseList(session, req.getRisn(), req.getBusinessUnit());
        response.setClauseList(clauseList);

        RiPoLineItem lineItem = null;
        if(riRecord.getPoNumber() != null && riRecord.getLineNumber() != null) {
            lineItem = riPoLineItemDAO.getLineItem(session, riRecord.getReleaseNum(), riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getLineNumber());
        }
        if(lineItem != null) {
            response.setRiPoLineItem(lineItem);
        }

        if(!"T".equals(riRecord.getPurchDetailViewed()) && "S".equals(riRecord.getInspStatus())) {
            riRecord.setPurchDetailViewed("T");
            riRecord.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(session, riRecord);
        }

        return response;
    }

    @Transactional
    public RICriteriaListResponseDTO addCriteriaRow(RIInspectSaveRequestDTO req) throws Exception {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        RICriteriaRecordDTO exist = req.getRiCriteriaRecords().get(0);
        if("X".equals(exist.getCritType()) && !"V".equals(exist.getMeasurementType())) {
            response.setMessage("ROW_ADD_FOR_VARIABLE");
            return response;
        }

        Session session = sessionFactory.getCurrentSession();

        // create a new numResult
        RiNumResult riNumResult = buildNumResult(req.getRisn(), req.getBusinessUnit(), exist.getPiece(), exist.getCritCode(), exist.getCritSn(), "I", exist.getMeasurementType(), exist.getSerialNum(), false);
        riResultDAO.saveRiNumResult(session, riNumResult);

        RICriteriaRecordDTO dto = new RICriteriaRecordDTO();
        String[] ignore = {"actionCode", "attribute", "numCritType", "findingCode", "measure", "riNumResultPk"};
        copyProperties(exist, dto, ignore);
        dto.setNumCritType(riNumResult.getCritType());
        dto.setRiNumResultPk(riNumResult.getRiNumResultPk());

        List<RICriteriaRecordDTO> riCriteriaRecords = new ArrayList<>();
        riCriteriaRecords.add(dto);

        response.setRiCriteriaRecords(riCriteriaRecords);

        return response;
    }

    private int getPieceSummary(List<RiNumResult> numList, Set<String> pieces, Set<String> serials) {
        int rowCnt = 0;

        if(numList != null && !numList.isEmpty()) {
            for(RiNumResult num : numList) {
                rowCnt++;
                if(StringUtils.isNotEmpty(num.getPiece())) {
                    pieces.add(num.getPiece());
                }
                if(StringUtils.isNotEmpty(num.getSerialNum())) {
                    serials.add(num.getSerialNum());
                }
            }
        }

        return rowCnt;
    }

    @Transactional
    public RICriteriaListResponseDTO addRemainingCriteriaRows(RIInspectSaveRequestDTO req) throws Exception {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

        List<RICriteriaRecordDTO> newCritList = new ArrayList<>();

        RICriteriaRecordDTO exist = req.getRiCriteriaRecords().get(0);
        if("X".equals(exist.getCritType()) && !"V".equals(exist.getMeasurementType())) {
            response.setMessage("ROW_ADD_FOR_VARIABLE");
            return response;
        }

        Session session = sessionFactory.getCurrentSession();

        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        List<RiTransact> transactList = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), req.getBusinessUnit());
        RiResult riResult = riResultDAO.getRiResult(session, exist.getRiResultPk());

        String cntType = exist.getPreloadQtyType();

        int rowPerPiece = 1;

        if("S".equals(cntType)) {
            Long longPer = exist.getNumberRowsPerPiece();
            if(longPer != null && longPer > 1L) {
                rowPerPiece = longPer.intValue();
            }
        }
        BigDecimal lotQty = riRecord.getLotQty();
        long pieceLimit = (lotQty != null ? lotQty.longValue() : 0);

        // get piece count
        List<RiNumResult> numList = riResultDAO.getRiNumResults(session, req.getRisn(), req.getBusinessUnit(), exist.getCritCode(), exist.getCritSn());

        SortedSet<String> pieces = new TreeSet<>();
        SortedSet<String> serials = new TreeSet<>();
        int rowCnt = getPieceSummary(numList, pieces, serials);
        int lpiece = 0;
        if(pieces.size() > 0) {
            String piece = pieces.last();
            // convert to long
            lpiece = Integer.parseInt(piece);
        } else if(serials.size() > 0) {
            lpiece = serials.size();
        } else {
            lpiece = (rowCnt / rowPerPiece);
        }
        long limit = pieceLimit - lpiece;
        RiNumResult nr = null;
        for(long i = 0; i < limit; i++) {
            lpiece++;
            String piece = String.format("%03d", lpiece);
            for(int j = 0; j < rowPerPiece; j++) {
                nr = buildNumResult(riResult.getRisn(), riResult.getBusinessUnit(), piece,
                        riResult.getCritCode(), riResult.getCritSn(), "I",
                        exist.getMeasurementType(), getTransactSerial(transactList, lpiece - 1), false);

                riResultDAO.saveRiNumResult(session, nr);

                RICriteriaRecordDTO dto = new RICriteriaRecordDTO();
                String[] ignore = {"piece", "measure", "attribute", "actionCode", "findingCode", "riNumResultPk", "numCritType"};
                copyProperties(exist, dto, ignore);
                dto.setRiNumResultPk(nr.getRiNumResultPk());
                dto.setSerialNum(nr.getSerialNum());
                dto.setPiece(nr.getPiece());
                dto.setNumCritType(nr.getCritType());
                dto.setNumResultSn(nr.getNumResultSn());
                newCritList.add(dto);
            }
        }

        response.setRiCriteriaRecords(newCritList);

        return response;
    }

    @Transactional
    public SuccessDTO deleteCriteriaRow(RIInspectSaveRequestDTO req) throws Exception {
        SuccessDTO response = new SuccessDTO();

        RICriteriaRecordDTO exist = req.getRiCriteriaRecords().get(0);
        if("X".equals(exist.getCritType()) || !"I".equals(exist.getNumCritType())) {
            response.setMessage("CRITERIA_ROW_NO_DELETE");
            return response;
        }

        Session session = sessionFactory.getCurrentSession();

        int cnt = riResultDAO.deleteNumResult(session, exist.getRiNumResultPk(), userInfo.getLoginId());
        if(cnt > 0) {
            response.setSuccess(true);
        } else {
            response.setSuccess(false);
        }

        return response;
    }

    @Transactional
    public RiRecordAuditListResponseDTO getRiRecordAuditList(RiRecordAuditListRequestDTO req) throws Exception {
        RiRecordAuditListResponseDTO response = new RiRecordAuditListResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<RiRecordAudit> auditList = receivingDAO.getRiRecordAuditList(session, req.getBusinessUnit(), req.getRisn());
        response.setAuditList(auditList);
        return response;
    }

    @Transactional
    public RiTransactHistListResponseDTO getRiTransactHistList(RiTransactHistListRequestDTO req) throws Exception {
        RiTransactHistListResponseDTO response = new RiTransactHistListResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<RiTransactHist> histList = receivingDAO.getRiTransactHistList(session, req.getBusinessUnit(), req.getReceiverNum());
        response.setHistList(histList);
        return response;
    }

    @Transactional
    public GetRiTransactListResponseDTO getRiTransactList(GetRiTransactListRequestDTO req) throws Exception {
        GetRiTransactListResponseDTO response = new GetRiTransactListResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> buList = List.of(req.getBusinessUnit());
        if (req.isUseAllMbuCbu()) {
            buList = businessUnitService.getRelatedBusinessUnits(session, req.getBusinessUnit());
        }
        List<RiTransact> riTransactList = receivingDAO.getRiTransactList(session, req.getPartNumber(), buList, req.getReceiverNum());
        response.setRiTransactList(riTransactList);
        return response;
    }

    @Transactional
    public RIIdentificationRecordDTO reverseRiRecord(RIIdentificationRequestDTO req) throws Exception {
        RIIdentificationRecordDTO response = new RIIdentificationRecordDTO();

        Session session = sessionFactory.getCurrentSession();

        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), req.getRisn(), null);
        RiRecord origRiRecord = riRecord.clone();

        boolean isSourceInspection = "S".equals(riRecord.getInspOrigin());

        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        List<RiTransactDTO> riTransactDTOList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), buList);
        List<RiTransact> riTransactList = new ArrayList<>();
        for(RiTransactDTO riTransactDTO : riTransactDTOList) {
            RiTransact riTransact = new RiTransact();
            copyProperties(riTransactDTO, riTransact);
            riTransactList.add(riTransact);
        }

        if("S".equals(riRecord.getInspStatus())
                && !TipUtils.bigDecimalEqual(riRecord.getQtyOpen(), riRecord.getLotQty())) {
            response.setMessage("REVERSE_WAITING_ERR");
            return response;
        }

        if("C".equals(riRecord.getInspStatus())) {
            logger.debug("Moving from complete to started.");
            riRecord.setInspStatus("S");
            riRecord.setWhoModified(userInfo.getLoginId());
            receivingDAO.saveRiRecord(session, riRecord);
            if (MRP_TYPE.DELTEK.getValue().equals(riRecord.getHostMrpType())) {
                saveGHostTransDeltek(riRecord, riTransactList, origRiRecord);
            } else {
                List<RiTransactDTO> oldRiTransactList = receivingDAO.getOldRiTransactList(riRecord.getReceiverNum(), buList);
                saveGHostTrans(riRecord, riTransactList, oldRiTransactList, origRiRecord);
            }
        } else if("S".equals(riRecord.getInspStatus())) {
            logger.debug("Moving from started to waiting.");
            int cnt = 0;
            // delete riNumResult records
            cnt = riResultDAO.deleteHardNumResults(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiNumResult");
            // delete riResult records
            cnt = riResultDAO.deleteHardResults(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiResult");
            if (isSourceInspection) {
                cnt = riResultDAO.deleteHardSrcResults(session, riRecord.getRisn(), riRecord.getBusinessUnit());
                logger.debug(cnt + " records hard deleted from RiSrcResult");
            }
            // delete riResultToolUsage and hist
            cnt = riToolUsageDAO.deleteHardRiResultToolUsage(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiResultToolUsage");
            cnt = riToolUsageDAO.deleteHardRiResultToolUsageHist(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiResultToolUsageHist");
            // check/delete riTransact, TRACE_FROM_HOST
            if(StringUtils.isEmpty(riRecord.getTraceFromHost())) {
                // delete transact records.
                cnt = riTransactDAO.deleteRiRecordTransacts(session, riRecord.getReceiverNum(), riRecord.getBusinessUnit());
                logger.debug(cnt + " records hard deleted from RiTransact");
                cnt = riTransactDAO.deleteRiRecordTransactHists(session, riRecord.getReceiverNum(), riRecord.getBusinessUnit());
                logger.debug(cnt + " records hard deleted from RiTransactHist");
            }
            // delete time records.
            cnt = receivingDAO.deleteHardRiTime(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiTime");
            // delete RiReceiverClause records.
            cnt = receivingDAO.deleteHardRiReceiverClause(session, riRecord.getRisn(), riRecord.getBusinessUnit());
            logger.debug(cnt + " records hard deleted from RiReceiverClause");
            // delete non-W audit records
            List<RiRecordAudit> auditList = receivingDAO.getRiRecordAuditList(session, riRecord.getBusinessUnit(), riRecord.getRisn());

            long lastResultMtsn = 0;
            long lastAttachGrp = 0;
            for(RiRecordAudit audit : auditList) {
                Long curResultMtsn = audit.getLotResultMtsn();
                long curAttachGrp = audit.getAttachmentGrp();

                if(curResultMtsn != null && curResultMtsn != 0) {
                    // current record has a lotResultMtsn
                    if(curResultMtsn != lastResultMtsn && lastResultMtsn > 0) {
                        // current record not the same as last, remove last
                        cnt = memosDAO.deleteHardMemo(session, "RI", riRecord.getBusinessUnit(), lastResultMtsn);
                        logger.debug(cnt + " records hard deleted from RiMemoText");
                    }
                    lastResultMtsn = curResultMtsn;
                } else if(lastResultMtsn > 0) {
                    // current record doesn't have lotResultMtsn, but last did, so remove last
                    cnt = memosDAO.deleteHardMemo(session, "RI", riRecord.getBusinessUnit(), lastResultMtsn);
                    logger.debug(cnt + " records hard deleted from RiMemoText");
                    lastResultMtsn = 0;
                }
                // removing attachments
                if(curAttachGrp != 0) {
                    if(curAttachGrp != lastAttachGrp && lastAttachGrp > 0) {
                        cnt = attachmentsDAO.deleteHardAttachments(session, "RI", lastAttachGrp, riRecord.getBusinessUnit());
                        logger.debug(cnt + " attachments hard deleted");
                    }
                    lastAttachGrp = curAttachGrp;
                } else if(lastAttachGrp > 0) {
                    cnt = attachmentsDAO.deleteHardAttachments(session, "RI", lastAttachGrp, riRecord.getBusinessUnit());
                    logger.debug(cnt + " attachments hard deleted");
                    lastAttachGrp = 0;
                }
                // actual audit hard delete
                session.delete(audit);
            }
            if(lastResultMtsn > 0) {
                // have a non-matching mtsn, remove last
                cnt = memosDAO.deleteHardMemo(session, "RI", riRecord.getBusinessUnit(), lastResultMtsn);
                logger.debug(cnt + " records hard deleted from RiMemoText");
            }
            if(lastAttachGrp > 0) {
                cnt = attachmentsDAO.deleteHardAttachments(session, "RI", lastAttachGrp, riRecord.getBusinessUnit());
                logger.debug(cnt + " attachments hard deleted");
            }
            //
            /* reset if needed: LOT_RESULT_MTSN PURCH_DETAIL_VIEWED
             * ATTACHMENT_GRP HAS_INSPECTOR_ATTACH
             */
            riRecord.setRevision(0L);
            riRecord.setInspStatus("W");
            riRecord.setLotResultMtsn(0L);
            riRecord.setAttachmentGrp(0L);
            riRecord.setPurchDetailViewed("F");
            riRecord.setHasInspectorAttach("F");
            riRecord.setWhoModified(userInfo.getLoginId());
            riRecord.setApprovedBy(null);
            riRecord.setDateApproved(null);
            riRecord.setRiApproved("F");
            if(!"S".equals(riRecord.getInspOrigin())) {
                if (!isNullorEmpty(riRecord.getTraceFromHost())) {
                    if (riRecord.getTraceFromHost().contains("SERIAL") && riRecord.getTraceFromHost().contains("LOT")) {
                        riRecord.setIsSerialized("T");
                        riRecord.setIsLotSerial("T");
                    } else if (riRecord.getTraceFromHost().contains("LOT")) {
                        riRecord.setIsSerialized("F");
                        riRecord.setIsLotSerial("T");
                    } else if (riRecord.getTraceFromHost().contains("SERIAL")) {
                        riRecord.setIsSerialized("T");
                        riRecord.setIsLotSerial("F");
                    } else {
                        riRecord.setIsSerialized("F");
                        riRecord.setIsLotSerial("F");
                    }
                } else {
                    riRecord.setIsSerialized("F");
                    riRecord.setIsLotSerial("F");
                }
            }
            riRecord.setQtyAccepted(BigDecimal.ZERO);
            riRecord.setQtyDestroyed(BigDecimal.ZERO);
            riRecord.setQtyMrb(BigDecimal.ZERO);
            riRecord.setQtyRejected(BigDecimal.ZERO);
            riRecord.setQtyScrap(BigDecimal.ZERO);
            riRecord.setQtyStocked(BigDecimal.ZERO);
            if (!StringHelper.isNullorEmpty(req.getReversalComment())) {
                long mtsn = memoService.saveMemo("RI", req.getBusinessUnit(), req.getReversalComment(), riRecord.getEditReversalMtsn());
                riRecord.setEditReversalMtsn(mtsn);
            }
            receivingDAO.saveRiRecord(session, riRecord);

        } else {
            logger.debug("Nothing to do, we're waiting already");
        }

        return response;
    }

    @Transactional
    public RIIdentificationRecordDTO skipRiInspect(RiSkipLotRequestDTO req) throws Exception, Throwable {
        RIIdentificationRecordDTO response = new RIIdentificationRecordDTO();
        List<String> warningsAccepted = new ArrayList<>();
        RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getRisn(), null);
        RiRecord oldRiRecord = riRecord.clone();
        Session session = sessionFactory.getCurrentSession();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(req.getBusinessUnit(), session);

        List<String> buList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        if(gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }
        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);
        RiSetup riSetup = riSetupDAO.getSiConfig(session, req.getBusinessUnit());
        RiResultSaveRequestDTO riRequest = new RiResultSaveRequestDTO();
        riRequest.setBusinessUnit(req.getBusinessUnit());
        // updated what closes ri
        riRequest.setCompleteInspection(true);
        riRequest.setRiRecord(riRecord);
        riRequest.setRiFirstArticle(null);
        if(req.getUserAcceptedWarnings() != null && req.getUserAcceptedWarnings().size() > 0){
            riRequest.setUserAcceptedWarnings(req.getUserAcceptedWarnings());
        }else{
            riRequest.setUserAcceptedWarnings(new ArrayList<>());
        }
        riRequest.setTransactList(null);
        riRequest.setUpdatedQtyFromNc(false);
        riRequest.setUserAcceptedAllWarnings(req.getUserAcceptedAllWarnings());

        if( StringUtils.isNotEmpty(req.getLocation())) {
            riRecord.setLocation(req.getLocation());
        }
        Map<String, String[]> fails = validateRiResult(session, riSetup, riRecord, buList, riRequest, false, true);
        if(fails.size() > 0) {
            String tempMessage = new ObjectMapper().writeValueAsString(fails);
            response.setMessage(tempMessage.trim());
            return response;
        }

        if("T".equals(riSetup.getReqInspectorAttach()) && (req.getAttachmentGrp() == null || req.getAttachmentGrp() == 0)) {
            response.setMessage("REQ_ONE_ATTACHMENT");
            return response;
        }

        if("P".equals(riSetup.getReqInspectorRemarks()) && StringUtils.isEmpty(req.getLotResultText())) {
            response.setMessage("INSPECT_REMARKS_HARD");
            return response;
        }

        String busUnit;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            busUnit = gBusinessUnit.getParentBu();
        } else {
            busUnit = gBusinessUnit.getBusinessUnit();
        }
        RiMaster riMaster = null;
        RiRecord sourceInspection = null;
        if(req.isSkipUsingCertifiedSupPart()) {
            //nothing to do here

        } else if(req.isSkipUsingSourceInspection()) {
            if(isNullorEmpty(req.getSourceInspectionUsed())) {
                response.setMessage("MATCHING_COMPLETED_SOURCE_INSPECTION_NOT_FOUND");
                return response;
            } else {
                sourceInspection = receivingDAO.getRiRecord(req.getBusinessUnit(), 0, req.getSourceInspectionUsed());
                if(sourceInspection == null) {
                    response.setMessage("MATCHING_COMPLETED_SOURCE_INSPECTION_NOT_FOUND");
                    return response;
                } else {
                    riRecord.setSrcDateInserted(sourceInspection.getSrcDateInserted());
                    riRecord.setSrcsn(sourceInspection.getRisn());
                }
            }
        } else {//Skip using skiplot
            riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "S");
            if(riMaster == null) {
                response.setMessage("SKIPLOT_PROCESSING_NOT_VALID");
                return response;
            }

            //  confirm we can skip
            Long qualLotsReq = (riMaster.getQualLotsReq() != null ? riMaster.getQualLotsReq() : 0);
            Long qualLotsCompl = (riMaster.getQualLotsCompl() != null ? riMaster.getQualLotsCompl() : 0);
            Long lotsSkipped = (riMaster.getLotsSkipped() != null ? riMaster.getLotsSkipped() : 0);
            Long skipLots = (riMaster.getSkipFrequency() != null ? riMaster.getSkipFrequency() : 0);
            if(qualLotsCompl < qualLotsReq || lotsSkipped >= skipLots) {
                response.setMessage("SKIPLOT_PROCESSING_NOT_VALID");
                return response;
            }
        }

        // updateRelation riTransact(s)

        List<RiTransact> tlist = req.getTransactList();
        if(tlist != null && !tlist.isEmpty()) {
            for(RiTransact item : req.getTransactList()) {
                item.setAction("A");
                item.setWhoResp(userInfo.getLoginId());
            }
            RITransactListRequestDTO tdto = new RITransactListRequestDTO();
            tdto.setRisn(req.getRisn());
            tdto.setBusinessUnit(req.getBusinessUnit());
            tdto.setTransactList(tlist);
//            tdto.setUserAcceptedAllWarnings(req.getUserAcceptedAllWarnings());
            RITransactListResponseDTO res = saveRiTransactList(session, tdto);
            //If autocompleting because of certified supplier/part or matching completed source inspection than User must have accepted all warnings earlier. hence we don't need to warn again. For skip lot completion default behaviour will continue
            if(StringUtils.isNotEmpty(res.getMessage()) && !req.isSkipUsingCertifiedSupPart() && !req.isSkipUsingSourceInspection()) {
                response.setMessage(res.getMessage());
                return response;
            }
            response.setTransactList(res.getTransactList());
        }
        else{
            List<RiTransactDTO> transactList = new ArrayList<>();
            response.setTransactList(transactList);
            if(!"N".equals(riSetup.getInvokeTraceControl()) && (req.getUserAcceptedAllWarnings() == null || req.getUserAcceptedAllWarnings() == false)) {

                GItemMaster part = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);

                String fkey = validateByPartTrace(req.getTransactList(), part, riRecord.getLotQty());
                //If autocompleting because of certified supplier/part or matching completed source inspection than User must have accepted all warnings earlier. hence we don't need to warn again. For skip lot completion default behaviour will continue
                if(fkey.length() > 0 && !req.isSkipUsingCertifiedSupPart() && !req.isSkipUsingSourceInspection()) {
                    ResultAndMessage resultPair = new ResultAndMessage();
                    resultPair.setIsSuccessful(false);
                    if("M".equals(riSetup.getInvokeTraceControl())) {
                        resultPair.setMessage("TRACE_MISSING_WARN");
                        addThisFailure(fails, resultPair, ValidationType.Lookup, fkey, warningsAccepted);
                    } else {
                        resultPair.setMessage("TRACEABLE_REQUIRED");
                        addThisFailure(fails, resultPair, ValidationType.Validation, fkey, warningsAccepted);
                    }
                    String tempMessage = "";
                    if(fails.size() > 0) {
                        tempMessage = new ObjectMapper().writeValueAsString(fails);
                        response.setMessage(tempMessage.trim());
                        return response;
                    }
                }
            }
        }

        // save memo
        String memoText = req.getLotResultText();
        if(memoText != null){
            memoText = memoText.trim();
        } else {
            memoText = "";
        }
        long mtsn = memosDAO.updateMemo(session, "RI", memoText, req.getBusinessUnit(), 0);
        if (sourceInspection != null) {
            autoFillRiCriteriaUsingSi(riRecord, tlist, sourceInspection.getRisn(), riSetup, null);
            riRecord = receivingDAO.getRiRecord(riRecord.getBusinessUnit(), riRecord.getRisn(), null);
        }
        riRecord.setLotResultMtsn(mtsn);

        // updateRelation riRecord
        riRecord.setInspStatus("C");
        riRecord.setIitype("S");
        riRecord.setQtyAccepted(riRecord.getLotQty());
        riRecord.setQtyDestroyed(BigDecimal.ZERO);
        riRecord.setQtyMrb(BigDecimal.ZERO);
        riRecord.setQtyOpen(BigDecimal.ZERO);
        riRecord.setQtyRejected(BigDecimal.ZERO);
        riRecord.setQtyScrap(BigDecimal.ZERO);
        Date now = dateUtils.getCurrentUTCDate();
        riRecord.setDateCompleted(now);
        riRecord.setDateInsp(now);
        riRecord.setInspBy("system");
        Long attachGrp = (req.getAttachmentGrp() != null ? req.getAttachmentGrp() : 0);
        riRecord.setAttachmentGrp(attachGrp);
        if(req.getAttachmentGrp() != null && req.getAttachmentGrp() > 0) {
            riRecord.setHasInspectorAttach("T");
        }

        if(!isNull(itemMaster)) {
            if(!isNullorEmpty(itemMaster.getDfltLocationAccept())) {
                riRecord.setLocationAccept(itemMaster.getDfltLocationAccept());
            } else {
                if (!isNullorEmpty(riRecord.getWarehouse())) {
                    List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), buList);
                    if ( warehouseList!= null && warehouseList.size()>0) {
                        riRecord.setLocationAccept(warehouseList.get(0).getLocationAccept());
                    }
                }
            }
        }

        receivingDAO.saveRiRecord(session, riRecord);
        nonconformanceService.processRIRecordTraceableConfigurationUpdate(riRecord, session);
        response.setRiRecord(riRecord);

        if(req.isSkipUsingCertifiedSupPart()) {
            //nothing to do here
        } else if(req.isSkipUsingSourceInspection()) {
            //Update qty in source inspection which are consumed
            if(sourceInspection != null) {
                BigDecimal srcRemainQty = sourceInspection.getSrcRmainQtyAcpt().subtract(riRecord.getLotQty());
                sourceInspection.setSrcRmainQtyAcpt(srcRemainQty);
                if(srcRemainQty.compareTo(BigDecimal.ZERO) <= 0) {
                    sourceInspection.setSrcFullyReceived("T");
                }
                receivingDAO.saveOrUpdate(sourceInspection);
            }
        } else {
            // updateRelation riMaster
            if(riMaster != null) {
                riMaster.setLotsSkipped((riMaster.getLotsSkipped() != null) ? (riMaster.getLotsSkipped() + 1L) : 1L);
                riMaster.setLastSkipDate(now);
                riMaster.setLastSkipSn(riRecord.getRisn());
                riMaster.setSkipDateMod(now);
                riMaster.setSkipWhoMod(userInfo.getLoginId());
                riMaster.setSkipRev(riMaster.getSkipRev() + 1);
                riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId());
            }
        }
        this.peformOpearionsToSkipRI(riRecord, busUnit, oldRiRecord);
        return response;
    }

    public RiTransactUpdateResponseDTO updateSaveRiTransact(RiTransactUpdateRequestDTO request) throws Exception {
        RiTransactUpdateResponseDTO response = new RiTransactUpdateResponseDTO();
        RiTransactDTO oldRecord;
        RiTransact newRecord = new RiTransact();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getRiTransactRecord().getBusinessUnit());
        if(!request.isIsNew()) {
            oldRecord = receivingDAO.getRiTransact(request.getRiTransactRecord().getRiTransactSn(), businessUnits);
            if(isNull(oldRecord)) {
                response.setMessage("RI_TRANSACT_NOT_FOUND");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            copyProperties(oldRecord, newRecord);
        } else {
            newRecord.setDateTransact(utilDAO.getCurrentUTCDate());
            newRecord.setBusinessUnit(request.getRiTransactRecord().getBusinessUnit());
            RiRecord receiver = receivingDAO.getRiRecord(newRecord.getBusinessUnit(), -1L, newRecord.getReceiverNum());
            if (newRecord.getShelfLifeExpire() == null &&
                    !isNull(receiver.getDateRec()) && !isNull(receiver.getPartNumber())) {
                GItemMaster gItemMaster = itemDAO.getGItemMaster(receiver.getPartNumber(), newRecord.getBusinessUnit());
                newRecord.setShelfLifeExpire(calculateShelfLifeExpirationDate( receiver.getDateRec(),gItemMaster));
            }
        }
        String[] excluded = {"riTransactPk", "riTransactSn", "businessUnit", "dateTransact", "manufacturerDesc"};
        copyProperties(request.getRiTransactRecord(), newRecord, excluded);
        receivingDAO.updateSaveRiTransact(newRecord, request.isIsNew());
        RiTransactDTO newerRecord = receivingDAO.getRiTransact(newRecord.getRiTransactSn(), businessUnits);
        response.setRiTransactRecord(newerRecord);
        return response;
    }

    public SrReceiverUpdateResponseDTO updateSaveSrReceiver(SrReceiverUpdateRequestDTO request) throws Exception {
        SrReceiverUpdateResponseDTO response = new SrReceiverUpdateResponseDTO();
        SrReceiver oldRecord;
        SrReceiver newRecord = new SrReceiver();
        if(isNull(request.getSrReceiverRecord().getScheduleDate())) {
            response.setMessage("PLEASE_ENTER_A_DATE_SCHEDULED_BEFORE_CONTINUING");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if(isNull(request.getSrReceiverRecord().getDateOrgPromised())) {
            response.setMessage("PLEASE_ENTER_A_DATE_ORIGINALLY_PROMISED_BEFORE_CONTINUING");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if(!request.isIsNew()) {
            oldRecord = srReceiverDAO.getSrReceiver(request.getSrReceiverRecord().getSrReceiverId(), request.getSrReceiverRecord().getBusinessUnit());
            if(isNull(oldRecord)) {
                response.setMessage("SR_RECEIVER_NOT_FOUND");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            copyProperties(oldRecord, newRecord);
        } else {
            newRecord.setBusinessUnit(request.getSrReceiverRecord().getBusinessUnit());
        }
        String[] excluded = {"srReceiverPk", "srReceiverId", "businessUnit"};
        copyProperties(request.getSrReceiverRecord(), newRecord, excluded);;
        srReceiverDAO.updateSaveSrReceiver(newRecord, request.isIsNew());
        SrReceiver newerRecord = srReceiverDAO.getSrReceiver(newRecord.getSrReceiverId(), newRecord.getBusinessUnit());
        response.setSrReceiverRecord(newerRecord);
        return response;
    }

    public RiSpecCriteriaListResponseDTO getRiSpecCriteriaList(RiSpecCriteriaRequestDTO req) {
        RiSpecCriteriaListResponseDTO response = new RiSpecCriteriaListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<RiCriteria> critList = new ArrayList<>();
        critList = riCriteriaDAO.getRiSpecificCriteriaList(req.getCritCode(), null, null, req.getPartNumber(), req.getPartRevision(), req.getSupplier(), req.getSiteCode(), req.getManufacturer(), req.getPoNumber(), req.getPoLine(), null, req.getRStatus(), null, null, null, businessUnits, null);
        response.setRiCriteriaRecords(critList);
        return response;
    }

    public RiSpecCriteriaListResponseDTO getRiSpecificCriteriaHistory(RiSpecificCriteriaHistoryRequestDTO req) {
        RiSpecCriteriaListResponseDTO response = new RiSpecCriteriaListResponseDTO();
        response.setRiCriteriaRecords(riCriteriaDAO.getRiSpecificCriteriaHistory(req.getCritSn(), req.getCritCode(), req.getBusinessUnit()));
        return response;
    }

    @Transactional
    public RiSkipLotTmplListResponseDTO getRiSkipLotTmplList(RiSkipLotTmplListRequestDTO req) {
        RiSkipLotTmplListResponseDTO response = new RiSkipLotTmplListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setRiSkipLotTmplList(riSkipLotTmplDAO.getRiSkipLotTmplList(sessionFactory.getCurrentSession(), req, businessUnits));
        return response;
    }

    @Transactional
    public RiSkipLotTmplUpdateResponseDTO updateSaveRiSkipLotTmpl(RiSkipLotTmplUpdateRequestDTO req) throws Exception {
        RiSkipLotTmplUpdateResponseDTO response = new RiSkipLotTmplUpdateResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getRiSkipLotTmplRecord().getBusinessUnit());
        GPartGroup partGroup = gPartGroupDAO.getPartGroup(session, req.getRiSkipLotTmplRecord().getPartGroup(), businessUnits);
        if(isNull(partGroup)) {
            response.setMessage("PLEASE_ENTER_A_VALID_PART_GROUP");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        RiSkipLotTmpl record = riSkipLotTmplDAO.getRiSkipLotTmpl(session, req.getRiSkipLotTmplRecord().getBusinessUnit(), req.getRiSkipLotTmplRecord().getPartGroup());

        if (!req.isIsNew() && !req.isIsReactivating()) {
            if(isNull(record)) {
                response.setMessage("RI_SKIP_LOT_TEMPLATE_NOT_FOUND");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            String[] excluded = { "riSkipLotTmplPk" };
            copyProperties(req.getRiSkipLotTmplRecord(), record, excluded);
        } else {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(RiSkipLotTmpl.class,
                    "partGroup", req.getRiSkipLotTmplRecord().getPartGroup(),
                    req.getRiSkipLotTmplRecord().getBusinessUnit(), req.isIsNew(), req.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }

            record = new RiSkipLotTmpl();
            copyProperties(req.getRiSkipLotTmplRecord(), record);
            record.setRStatus("A");
        }
        riSkipLotTmplDAO.updateSaveRiSkipLotTmpl(record);
        RiSkipLotTmpl newRecord = riSkipLotTmplDAO.getRiSkipLotTmpl(session, req.getRiSkipLotTmplRecord().getBusinessUnit(), req.getRiSkipLotTmplRecord().getPartGroup());
        response.setRiSkipLotTmplRecord(newRecord);
        return response;
    }

    public AssociatedInventoryResponseDTO getAssociatedInventories(AssociatedInventoryRequestDTO req) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        AssociatedInventoryResponseDTO response = new AssociatedInventoryResponseDTO();
        response.setInventoryList(tcmInventoryDAO.getRiAssociatedRecords(businessUnitList, req));
        return response;
    }

    public void updateInventoryOnInspectionComplete(RiRecord ri, List<RiTransact> transactList, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        List<TcmInventory> inventoryList = new ArrayList<>();
        if(transactList != null) {
            for(RiTransact transact: transactList) {
                TcmInventory inventory = tcmInventoryDAO.getAssociatedInventoryForTransact(transact.getRiTransactPk(), businessUnitList);
                if(inventory != null) {
                    inventory.setInspectedBy(ri.getInspBy());
                    inventory.setDateReceiverCompleted(ri.getDateCompleted());
                    inventory.setInspectedBy(ri.getInspBy());
                    inventory.setReceiverDisposition(transact.getAction());
                    inventoryList.add(inventory);
                }
            }
            tcmInventoryDAO.saveOrUpdateObjects(inventoryList);
        }
    }

    public AssociatedInventoryResponseDTO validateInspectionCompleteForInventoryList(RiResultSaveRequestDTO req) {
        AssociatedInventoryResponseDTO response = new AssociatedInventoryResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<RiTransact> transactList = req.getTransactList();
        List<AssociatedInventoryRecordDTO> affectedList = new ArrayList<>();
        for(RiTransact transact: transactList) {
            TcmInventory inventory = tcmInventoryDAO.getAssociatedInventoryForTransact(transact.getRiTransactPk(), businessUnitList);
            if (inventory != null) {
                boolean valid = true;
                if ((transact.getShelfLifeExpire() == null && inventory.getShelfLifeExpirationDate() != null)
                        || (transact.getShelfLifeExpire() != null && inventory.getShelfLifeExpirationDate() == null)) {
                    valid = false;
                } else if ((transact.getShelfLifeExpire() != null && inventory.getShelfLifeExpirationDate() != null)
                        && ((transact.getShelfLifeExpire().getDate() != inventory.getShelfLifeExpirationDate().getDate())
                        || (transact.getShelfLifeExpire().getMonth() != inventory.getShelfLifeExpirationDate().getMonth())
                        || (transact.getShelfLifeExpire().getYear() != inventory.getShelfLifeExpirationDate().getYear()))) {
                    valid = false;
                }
                if (valid == false) {
                    AssociatedInventoryRecordDTO row = new AssociatedInventoryRecordDTO();
                    row.setInventoryItemNumber(inventory.getInventoryItemNumber());
                    row.setShelfLifeExpirationDate(inventory.getShelfLifeExpirationDate());
                    row.setLotCode(inventory.getLotCode());
                    row.setReceiverNum(inventory.getReceiverNumber());
                    row.setReceiverShelfLife(transact.getShelfLifeExpire());
                    affectedList.add(row);
                    response.setMessage("THE_SHELF_LIFE_EXPIRATION_DATES_BETWEEN_THE_ASSOCIATED_INVENTORY_ITEM_RECORDS_AND_THE_RECEIVER_DO_NOT_MATCH");
                }
            }
        }
        response.setInventoryList(affectedList);
        return response;
    }

    public List<Object> updateInventoryByRiTransact(RiTransact savedRiTransact, List<Object> saveObjectList, String inventoryItemNumber, String inspectedBy, List<String> buList) throws SQLException {
        TcmInventory inventoryToSave = tcmInventoryDAO.getTCMInventoryRecord(buList, savedRiTransact.getPartNumber(), inventoryItemNumber, "A");

        inventoryToSave.setReceiverNumber(savedRiTransact.getReceiverNum());
        inventoryToSave.setReceiverDisposition(savedRiTransact.getAction());
        saveObjectList.add(inventoryToSave);
        return saveObjectList;
    }

    public void splitRiTransactByQtyAndUpdate(RiTransact sourceTransact, List<String> inventoryList, List<String> buList, String inspectedBy) throws Exception {
        BigDecimal currentQtySn = sourceTransact.getQtySn();
        BigDecimal initialCurrentQtySn = currentQtySn;
        int remainingRequired = inventoryList.size();

        String[] ignore = {"riTransactPk", "riTransactSn", "qtySn", "revision", "dateTransact", "riNcsn"};

        int currentInventoryIndex = 0;
        List<Object> saveObjectList = new ArrayList<>();
        while(currentQtySn.compareTo(BigDecimal.ONE) > 0 && remainingRequired > 0) {
            if(remainingRequired == 1 && currentQtySn.compareTo(BigDecimal.ONE) == 0) {
                sourceTransact.setQtySn(BigDecimal.ONE);
                sourceTransact.setInventoryItemNumber(inventoryList.get(currentInventoryIndex));
                sourceTransact.setWhoResp(userInfo.getLoginId());
                RiTransact savedRiTransact = riTransactDAO.saveRiTransact(sourceTransact);
                saveObjectList = updateInventoryByRiTransact(savedRiTransact, saveObjectList, inventoryList.get(currentInventoryIndex), inspectedBy, buList);
                currentInventoryIndex ++;
                remainingRequired--;
            } else {
                RiTransact newTransact = new RiTransact();

                copyProperties(sourceTransact, newTransact, ignore);
                newTransact.setRevision(1L);
                newTransact.setQtySn(BigDecimal.ONE);
                newTransact.setDateTransact(dateUtils.getCurrentUTCDate());
                newTransact.setInventoryItemNumber(inventoryList.get(currentInventoryIndex));
                newTransact.setWhoResp(userInfo.getLoginId());
                RiTransact savedRiTransact = riTransactDAO.saveRiTransact(newTransact);
                saveObjectList = updateInventoryByRiTransact(savedRiTransact, saveObjectList, inventoryList.get(currentInventoryIndex), inspectedBy, buList);

                currentQtySn = currentQtySn.subtract(BigDecimal.ONE);
                currentInventoryIndex ++;
                remainingRequired --;
            }
        }

        if(currentQtySn.compareTo(initialCurrentQtySn) != 0){
            sourceTransact.setQtySn(currentQtySn);
            saveObjectList.add(sourceTransact);
        }

        if(remainingRequired > 0) {
            if(currentQtySn.compareTo(BigDecimal.ONE) == 0) {
                sourceTransact.setQtySn(currentQtySn);
                sourceTransact.setInventoryItemNumber(inventoryList.get(currentInventoryIndex));
                RiTransact savedRiTransact = riTransactDAO.saveRiTransact(sourceTransact);
                saveObjectList = updateInventoryByRiTransact(savedRiTransact, saveObjectList, inventoryList.get(currentInventoryIndex), inspectedBy, buList);
                currentInventoryIndex ++;
            } else {
                RiTransact newTransact = new RiTransact();
                copyProperties(sourceTransact, newTransact, ignore);
                newTransact.setRevision(1L);
                newTransact.setQtySn(BigDecimal.ONE);
                newTransact.setDateTransact(dateUtils.getCurrentUTCDate());
                newTransact.setInventoryItemNumber(inventoryList.get(currentInventoryIndex));
                RiTransact savedRiTransact = riTransactDAO.saveRiTransact(newTransact);
                saveObjectList = updateInventoryByRiTransact(savedRiTransact, saveObjectList, inventoryList.get(currentInventoryIndex), inspectedBy, buList);

                currentQtySn = currentQtySn.subtract(BigDecimal.ONE);
                sourceTransact.setQtySn(currentQtySn);
                saveObjectList.add(sourceTransact);
                currentInventoryIndex ++;
            }
        }

        receivingDAO.saveOrUpdateObjects(saveObjectList);
    }

    public BaseDTO updateInventoryAndTraceable(UpdateAssociatedInventoriesRequestDTO req) throws Exception{
        List<RiTransactWithInventoriesDTO> transactList = req.getTransactList();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        for(RiTransactWithInventoriesDTO transactInfo : transactList) {
            RiTransact sourceTransact = transactInfo.getTransact();
            List<String> inventoryList = transactInfo.getInventoryList();
            if(inventoryList.size() > 0) {
                splitRiTransactByQtyAndUpdate(sourceTransact, inventoryList, businessUnits, req.getInspectedBy());
            }
        }
        return new BaseDTO();
    }

    //Restored the original saveGHostTrans code (minus a few of Oracle specific lines) into this method for issue 40292 (TWJ-171) to get the Deltek interface working again
    //TODO - There is a fair amount of duplication between this code and saveGHostTrans and saveGHostTables.
    //TODO - Ideally when time allows, saveGHostTrans and saveGHostTables would be updated to properly handle Deltek data and this method would be removed.
    private void saveGHostTransDeltek ( RiRecord riRecord, List<RiTransact> transactList, RiRecord oldRecord ) throws IllegalAccessException, InvocationTargetException, Exception {
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(riRecord.getBusinessUnit());

        if (!"C".equals(riRecord.getInspStatus()) && "T".equals(bu.getSendOnlyCompletedReceiver())) {
            return;
        }
        List<String> buList = new ArrayList<String>();
        buList.add(riRecord.getBusinessUnit());
        long gHostTransPk = 0;

        List<InterfaceProfileToBuDTO> webInterfaceProfiles = interfaceDAO.getInterfaceProfilesForList(MRP_TYPE.getAllMRPTypes());


        if((webInterfaceProfiles.isEmpty() && isNullorEmpty(bu.getInterfaceType())) || "F".equals(riRecord.getFromHost()) || !"T".equals(riRecord.getInspRequired()) ||
                "W".equals(riRecord.getInspStatus())) {
            return;
        }
        if(riRecord.getInspStatus().equals(oldRecord.getInspStatus()) &&
                ((oldRecord.getQtyAccepted() == null) ? (riRecord.getQtyAccepted() == null || riRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyAccepted().compareTo(riRecord.getQtyAccepted()) == 0)) &&
                ((oldRecord.getQtyRejected() == null) ? (riRecord.getQtyRejected() == null  || riRecord.getQtyRejected().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyRejected().compareTo(riRecord.getQtyRejected()) == 0)) &&
                ((oldRecord.getQtyMrb() == null) ? (riRecord.getQtyMrb() == null || riRecord.getQtyMrb().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyMrb().compareTo(riRecord.getQtyMrb()) == 0)) &&
                ((oldRecord.getQtyScrap() == null) ? (riRecord.getQtyScrap() == null || riRecord.getQtyScrap().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyScrap().compareTo(riRecord.getQtyScrap()) == 0)) &&
                ((oldRecord.getQtyDestroyed() == null) ? (riRecord.getQtyDestroyed() == null || riRecord.getQtyDestroyed().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyDestroyed().compareTo(riRecord.getQtyDestroyed()) == 0) )) {
            return;
        }
        GHostTrans gHostTrans = gHostTransDAO.getLatestPendingHostTransForReceiver(riRecord.getRisn(), riRecord.getBusinessUnit());
        if(gHostTrans == null) {
            gHostTrans = new GHostTrans();
        }
        String[] propertiesToIgnore = new String[] { "hostPoKey", "useInvtAbbrv", "origLotQty" }; // removing line number from ignore, as it is required by deltek
        copyProperties( riRecord, gHostTrans, propertiesToIgnore );
        logger.log( Level.DEBUG, "set gHostTrans data" );
        gHostTrans.setTranstat( "R" );
        gHostTrans.setModuleCode( "RI" );
        gHostTrans.setQaOrderNumber( riRecord.getReceiverNum() );
        gHostTrans.setReceiptLine(null);
//        gHostTrans.setStepOrderSub( riRecord.getStepOrderSub() );
        gHostTrans.setOpControlInspection( "F" );
        gHostTrans.setOpControlManufacturing( "F" );
        gHostTrans.setOpControlOsp( "F" );
//        gHostTrans.setOrigLotQty(riRecord.getLotQty());
        BigDecimal riRecordQtyAccepted = !isNull(riRecord.getQtyAccepted()) ? riRecord.getQtyAccepted() : BigDecimal.ZERO;
        BigDecimal riRecordQtyRejected = !isNull(riRecord.getQtyRejected()) ? riRecord.getQtyRejected() : BigDecimal.ZERO;
        BigDecimal riRecordQtyMrb = !isNull(riRecord.getQtyMrb()) ? riRecord.getQtyMrb() : BigDecimal.ZERO;
        BigDecimal riRecordQtyScrap = !isNull(riRecord.getQtyScrap()) ? riRecord.getQtyScrap() : BigDecimal.ZERO;
        BigDecimal riRecordQtyDestroyed = !isNull(riRecord.getQtyDestroyed()) ? riRecord.getQtyDestroyed() : BigDecimal.ZERO;

        gHostTrans.setQtyAccepted(riRecordQtyAccepted); // no delta; absolute value for deltek
        gHostTrans.setQtyRejected(riRecordQtyRejected); // no delta; absolute value for deltek
        gHostTrans.setQtyMrb(riRecordQtyMrb); // no delta; absolute value for deltek
        gHostTrans.setQtyScrap(riRecordQtyScrap); // no delta; absolute value for deltek
        gHostTrans.setQtyDestroyed(riRecordQtyDestroyed); // no delta; absolute value for deltek

        gHostTrans.setPersonnelId(userDAO.getPersonnelId(riRecord.getInspBy()));
        gHostTrans.setInspId( riRecord.getRisn() );
        gHostTrans.setDateModified( dateUtils.getCurrentUTCDate() );

        if ( "C".equals( riRecord.getInspStatus() ) ) {
            gHostTrans.setDateCompleted( riRecord.getDateCompleted() );
        } else {
            gHostTrans.setDateCompleted( null );
        }

        if (MRP_TYPE.DELTEK.getValue().equals(riRecord.getHostMrpType())) {
            List<GWarehouse> warehouses = warehouseDAO.getWarehouseList(buList, riRecord.getWarehouse(), null, null, null, null);
            if (warehouses.size() == 1) {
                GWarehouse warehouse = warehouses.get(0);
                String costpointQcInspectId = "";
                if (!isNullorEmpty(warehouse.getCostpointPrepend())) {
                    costpointQcInspectId = warehouse.getCostpointPrepend();
                }
                String risnString = String.valueOf(riRecord.getRisn());
                if(risnString.length() + costpointQcInspectId.length() > 10) {
                    // 40292: Truncate the RISN to remove any leading zeros and to a maximum character size of 10 minus the length of the Costpoint_PrePend
                    int availableLength = 10 - costpointQcInspectId.length();
                    costpointQcInspectId += risnString.substring(risnString.length() - availableLength);
                } else {
                    if ("T".equals(warehouse.getCostpointLeftpadRisn())) {
                            costpointQcInspectId += "00000000000000".substring(0, 10 - (costpointQcInspectId.length() + risnString.length())) + risnString;
                    } else {
                        costpointQcInspectId += riRecord.getRisn();
                    }
                }
                gHostTrans.setCostpointQcInspectId(costpointQcInspectId);
                gHostTrans.setLocationAccept(riRecord.getLocationAccept());
//                gHostTrans.setLocationAccept(warehouse.getLocationAccept()); // need to check if these fields are populated properly, probably has the lowercase issue
                gHostTrans.setLocationReject(warehouse.getLocationReject()); // need to check if these fields are populated properly, probably has the lowercase issue
                gHostTrans.setLocationMrb(warehouse.getLocationMrb()); // need to check if these fields are populated properly, probably has the lowercase issue
                gHostTrans.setReasonCdReject(warehouse.getReasonCdReject() == null ? null: warehouse.getReasonCdReject().toUpperCase());
                gHostTrans.setReasonCdScrap(warehouse.getReasonCdScrap() == null ? null: warehouse.getReasonCdScrap().toUpperCase());
                gHostTrans.setReceiptLine(riRecord.getReceiptLine());
            }
        }

//      if(!"T".equals(bu.getUseCauseCodePaymentDisp()) || transactList.isEmpty()) {
            logger.log( Level.DEBUG, "save gHostTrans data" );
            gHostTrans.setPaymentDisp(bu.getCostpointDisposition());
            gHostTrans.setPaymentDispDit(bu.getCostpointDitPaymentDisp());
            gHostTransPk = inspectionDAO.saveGHostTrans( gHostTrans );
//      } else {
//          saveGHostTransPerNcline(gHostTrans, riRecord); // will create only one GHostTrans record for this time
//      }

        GItemMaster gItemMaster = itemDAO.getItemMasterAll(riRecord.getPartNumber(), "A", businessUnitService.getBusinessUnitList(riRecord.getBusinessUnit()) );

        boolean isDeltekInterface = MRP_TYPE.DELTEK.getValue().equals(riRecord.getHostMrpType());
        if(transactList != null) {
            RiTransactDAO.sortRiTransactForDeltek(transactList); // till now there is no way to relate GhostTransDisp with RiTransact later, Only probable way is to depend on order
        }
        // Removed this condition, as it conflicts with the inner conditions of 'for' block
//        if(!(isDeltekInterface &&
//                "Receipt".equals(bu.getSerialLotAssignmentAt()))) {
            for (RiTransact riTransact : transactList) {
                // TODO: delete trans host disp first
                GHostTransDisp gHostTransDisp = null;
                //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
                //if (gHostTransDisp == null) {
                gHostTransDisp = new GHostTransDisp();
                //}
                logger.log(Level.DEBUG, "set gHostTransDisp data");

                if(!isDeltekInterface || "Receipt".equals(bu.getSerialLotAssignmentAt()) || "Accept".equals(bu.getSerialLotAssignmentAt())) {
                    if(!isNullorEmpty(riRecord.getTraceFromHost())) {
                        if(riRecord.getTraceFromHost().contains("SERIAL")) {
                            gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                        }
                        if(riRecord.getTraceFromHost().contains("LOT")) {
                            gHostTransDisp.setLotCode(riTransact.getLotCode());
                        }
                        if(riRecord.getTraceFromHost().contains("DATE")) {
                            gHostTransDisp.setDateCode(riTransact.getDateCode());
                        }
                        if(riRecord.getTraceFromHost().contains("HEAT")) {
                            gHostTransDisp.setHeatCode(riTransact.getHeatCode());
                        }
                        if(riRecord.getTraceFromHost().contains("TRACE")) {
                            gHostTransDisp.setTraceCode(riTransact.getTraceCode());
                        }
                    } else {
                        if("T".equals(gItemMaster.getTraceBySerialNumber())) {
                            gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                        }
                        if("T".equals(gItemMaster.getTraceByLotCode())) {
                            gHostTransDisp.setLotCode(riTransact.getLotCode());
                        }
                        if("T".equals(gItemMaster.getTraceByDateCode())) {
                            gHostTransDisp.setDateCode(riTransact.getDateCode());
                        }
                        if("T".equals(gItemMaster.getTraceByHeatCode())) {
                            gHostTransDisp.setHeatCode(riTransact.getHeatCode());
                        }
                        if("T".equals(gItemMaster.getTraceByTraceCode())) {
                            gHostTransDisp.setTraceCode(riTransact.getTraceCode());
                        }
                        if("T".equals(gItemMaster.getTraceByShelfLife())) {
                            gHostTransDisp.setShelfLifeExpire(riTransact.getShelfLifeExpire());
                        }
                    }
                } else {
                    if("T".equals(gItemMaster.getTraceBySerialNumber())) {
                        gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                    }
                    if("T".equals(gItemMaster.getTraceByLotCode())) {
                        gHostTransDisp.setLotCode(riTransact.getLotCode());
                    }
                }
                gHostTransDisp.setTranstat("R");
                gHostTransDisp.setModuleCode("RI");
                gHostTransDisp.setinspId(riRecord.getRisn());
                gHostTransDisp.setDisposition(riTransact.getAction());
                gHostTransDisp.setQuantity(riTransact.getQtySn());
                gHostTransDisp.setBusinessUnit(riRecord.getBusinessUnit());
                gHostTransDisp.setQaOrderNumber(riRecord.getReceiverNum());
                gHostTransDisp.setHostInspId(riRecord.getHostInspId());
                gHostTransDisp.setHostSerialLotSubKey(riTransact.getHostSerialLotSubKey());
                gHostTransDisp.setHostTransQty(riTransact.getHostTransQty());
                gHostTransDisp.setSystemLot(riTransact.getSystemLot());
                gHostTransDisp.setArdNumber(riTransact.getArdNumber());
                gHostTransDisp.setHostOrderNumber(riTransact.getHostOrderNumber());
                //gHostTransDisp.setInspId(riRecord.getRisn());
                gHostTransDisp.setShelfLifeExpire(riTransact.getShelfLifeExpire());
                if(isDeltekInterface) {
                    if(!"T".equals(bu.getUseCauseCodePaymentDisp())) {
                        gHostTransDisp.setPaymentDisp(bu.getCostpointDisposition());
                    } else {
                        gHostTransDisp.setPaymentDisp(getRiTransactPaymentDisp(riTransact, riRecord.getBusinessUnit()));
                    }
                }
                gHostTransDisp.setBusinessUnit(riRecord.getBusinessUnit());
                gHostTransDisp.setDateModified(dateUtils.getCurrentSQLDate());
                gHostTransDisp.setgHostTransPk(gHostTransPk);
                gHostTransDisp.setNcsn(gHostTransDisp.getNcsn() != null ? gHostTransDisp.getNcsn() : null);
                logger.log(Level.DEBUG, "save gHostTransDisp data");
                inspectionDAO.saveGHostTransDisp(gHostTransDisp);
            }
//        }
    }

    private void saveGHostTrans ( RiRecord riRecord, List<RiTransact> transactList, List<RiTransactDTO> olRiTransactList, RiRecord oldRecord ) throws IllegalAccessException, InvocationTargetException, Exception {
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(riRecord.getBusinessUnit());
        if (MRP_TYPE.D365.getValue().equals(riRecord.getHostMrpType()) && !"C".equals(riRecord.getInspStatus()) &&
                "T".equals(bu.getSendOnlyCompletedReceiver())) {
            return;
        }
        List<InterfaceProfileToBuDTO> webInterfaceProfiles = interfaceDAO.getInterfaceProfilesForList(MRP_TYPE.getAllMRPTypes());

        if((webInterfaceProfiles.isEmpty()) || "F".equals(riRecord.getFromHost()) || !"T".equals(riRecord.getInspRequired()) ||
                "W".equals(riRecord.getInspStatus())) {
            return;
        }
        if(riRecord.getInspStatus().equals(oldRecord.getInspStatus()) &&
            ((oldRecord.getQtyAccepted() == null) ? (riRecord.getQtyAccepted() == null || riRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyAccepted().compareTo(riRecord.getQtyAccepted()) == 0)) &&
            ((oldRecord.getQtyRejected() == null) ? (riRecord.getQtyRejected() == null  || riRecord.getQtyRejected().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyRejected().compareTo(riRecord.getQtyRejected()) == 0)) &&
            ((oldRecord.getQtyMrb() == null) ? (riRecord.getQtyMrb() == null || riRecord.getQtyMrb().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyMrb().compareTo(riRecord.getQtyMrb()) == 0)) &&
            ((oldRecord.getQtyScrap() == null) ? (riRecord.getQtyScrap() == null || riRecord.getQtyScrap().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyScrap().compareTo(riRecord.getQtyScrap()) == 0)) &&
            ((oldRecord.getQtyDestroyed() == null) ? (riRecord.getQtyDestroyed() == null || riRecord.getQtyDestroyed().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyDestroyed().compareTo(riRecord.getQtyDestroyed()) == 0) )) {
            return;
        }

        BigDecimal riRecordQtyAccepted = !isNull(riRecord.getQtyAccepted()) ? riRecord.getQtyAccepted() : BigDecimal.ZERO;
        BigDecimal riRecordQtyRejected = !isNull(riRecord.getQtyRejected()) ? riRecord.getQtyRejected() : BigDecimal.ZERO;
        BigDecimal riRecordQtyMrb = !isNull(riRecord.getQtyMrb()) ? riRecord.getQtyMrb() : BigDecimal.ZERO;
        BigDecimal riRecordQtyScrap = !isNull(riRecord.getQtyScrap()) ? riRecord.getQtyScrap() : BigDecimal.ZERO;
        BigDecimal riRecordQtyDestroyed = !isNull(riRecord.getQtyDestroyed()) ? riRecord.getQtyDestroyed() : BigDecimal.ZERO;

        List<Long> riTransToUpdate = new ArrayList<>();
        //Non-serialized
        if(transactList == null || transactList.isEmpty()) {
            if("F".equals(bu.getSendOnlyCompletedReceiver())) {
                //send the difference only
                if(!isNull(oldRecord.getQtyMrb())) {
                    riRecordQtyMrb = riRecordQtyMrb.subtract(oldRecord.getQtyMrb());
                }
                if(!isNull(oldRecord.getQtyAccepted())) {
                    riRecordQtyAccepted = riRecordQtyAccepted.subtract(oldRecord.getQtyAccepted());
                }
                if(!isNull(oldRecord.getQtyRejected())) {
                    riRecordQtyRejected = riRecordQtyRejected.subtract(oldRecord.getQtyRejected());
                }
                if(!isNull(oldRecord.getQtyScrap())) {
                    riRecordQtyScrap = riRecordQtyScrap.subtract(oldRecord.getQtyScrap());
                }
                if(!isNull(oldRecord.getQtyDestroyed())) {
                    riRecordQtyDestroyed = riRecordQtyDestroyed.subtract(oldRecord.getQtyDestroyed());
                }
            }

            //INSERTING IN GHOST_TRANS FOR NON_TRACEABLE RECORD
            if(!"T".equals(riRecord.getIsSerialized()) && !"T".equals(riRecord.getIsLotControlled())) {
                //getting hostOrder number form SR receiver
                List<SrReceiver> srReceiverList = srReceiverDAO.getSrReceiverListOrderByLotQty(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
//                List<SrReceiver> srReceiverListForCorrection = new ArrayList<>(srReceiverList);
                List<SrReceiver> srReceiverListForCorrection =  new ArrayList<>();
                if (srReceiverList != null && !srReceiverList.isEmpty()) {
                   for (SrReceiver srReceiverRecord : srReceiverList) {
                       srReceiverListForCorrection.add(srReceiverRecord.clone());
                   }
                }
                //Insert each disposition into seperate row of G_HOST_TRANS
                if (riRecordQtyMrb.compareTo(BigDecimal.ZERO) != 0) {
                    if(riRecordQtyMrb.compareTo(BigDecimal.ZERO) > 0) {
                        while (riRecordQtyMrb.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
                            BigDecimal lotQty = srReceiverList.get(0).getLotQty();
                            String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
                            BigDecimal qtyToInsert = riRecordQtyMrb.min(lotQty);
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyMrb = riRecordQtyMrb.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverList.remove(0);
                            } else {
                                srReceiverList.get(0).setLotQty(lotQty);
                            }
                        }
                    } else {
                        while (riRecordQtyMrb.compareTo(BigDecimal.ZERO) < 0 && !srReceiverListForCorrection.isEmpty()) {
                            BigDecimal lotQty = srReceiverListForCorrection.get(0).getLotQty();
                            String hostOrderNumber = srReceiverListForCorrection.get(0).getHostOrderNumber();
                            lotQty = lotQty.multiply(new BigDecimal(-1));
                            BigDecimal qtyToInsert = riRecordQtyMrb.max(lotQty);
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyMrb = riRecordQtyMrb.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);

                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverListForCorrection.remove(0);
                            } else {
                                srReceiverListForCorrection.get(0).setLotQty(lotQty);
                            }
                        }
                    }
                }
                if ((riRecordQtyAccepted.compareTo(BigDecimal.ZERO) != 0)) {
                    if(riRecordQtyAccepted.compareTo(BigDecimal.ZERO) > 0) {
                        while (riRecordQtyAccepted.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
                            BigDecimal lotQty = srReceiverList.get(0).getLotQty();
                            String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
                            BigDecimal qtyToInsert = riRecordQtyAccepted.min(lotQty);
                            saveGHostTables(qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyAccepted = riRecordQtyAccepted.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverList.remove(0);
                            } else {
                                srReceiverList.get(0).setLotQty(lotQty);
                            }
                        }
                    } else {
                        while (riRecordQtyAccepted.compareTo(BigDecimal.ZERO) < 0 && !srReceiverListForCorrection.isEmpty()) {
                            BigDecimal lotQty = srReceiverListForCorrection.get(0).getLotQty();
                            String hostOrderNumber = srReceiverListForCorrection.get(0).getHostOrderNumber();
                            lotQty = lotQty.multiply(new BigDecimal(-1));
                            BigDecimal qtyToInsert = riRecordQtyAccepted.max(lotQty);
                            saveGHostTables(qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyAccepted = riRecordQtyAccepted.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverListForCorrection.remove(0);
                            } else {
                                srReceiverListForCorrection.get(0).setLotQty(lotQty);
                            }
                        }
                    }


                }
                if (riRecordQtyRejected.compareTo(BigDecimal.ZERO) != 0) {
                    if(riRecordQtyRejected.compareTo(BigDecimal.ZERO) > 0) {
                        while (riRecordQtyRejected.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
                            BigDecimal lotQty = srReceiverList.get(0).getLotQty();
                            String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
                            BigDecimal qtyToInsert = riRecordQtyRejected.min(lotQty);
                            saveGHostTables(BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyRejected = riRecordQtyRejected.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverList.remove(0);
                            } else {
                                srReceiverList.get(0).setLotQty(lotQty);
                            }
                        }
                    } else {
                        while (riRecordQtyRejected.compareTo(BigDecimal.ZERO) < 0 && !srReceiverListForCorrection.isEmpty()) {
                            BigDecimal lotQty = srReceiverListForCorrection.get(0).getLotQty();
                            String hostOrderNumber = srReceiverListForCorrection.get(0).getHostOrderNumber();
                            lotQty = lotQty.multiply(new BigDecimal(-1));
                            BigDecimal qtyToInsert = riRecordQtyRejected.max(lotQty);
                            saveGHostTables(BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyRejected = riRecordQtyRejected.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverListForCorrection.remove(0);
                            } else {
                                srReceiverListForCorrection.get(0).setLotQty(lotQty);
                            }
                        }
                    }

                }
                if (riRecordQtyScrap.compareTo(BigDecimal.ZERO) != 0) {
                    if(riRecordQtyScrap.compareTo(BigDecimal.ZERO) > 0) {
                        while (riRecordQtyScrap.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
                            BigDecimal lotQty = srReceiverList.get(0).getLotQty();
                            String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
                            BigDecimal qtyToInsert = riRecordQtyScrap.min(lotQty);
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyScrap = riRecordQtyScrap.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverList.remove(0);
                            } else {
                                srReceiverList.get(0).setLotQty(lotQty);
                            }
                        }
                    } else {
                        while (riRecordQtyScrap.compareTo(BigDecimal.ZERO) < 0 && !srReceiverListForCorrection.isEmpty()) {
                            BigDecimal lotQty = srReceiverListForCorrection.get(0).getLotQty();
                            String hostOrderNumber = srReceiverListForCorrection.get(0).getHostOrderNumber();
                            lotQty = lotQty.multiply(new BigDecimal(-1));
                            BigDecimal qtyToInsert = riRecordQtyScrap.max(lotQty);
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyScrap = riRecordQtyScrap.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverListForCorrection.remove(0);
                            } else {
                                srReceiverListForCorrection.get(0).setLotQty(lotQty);
                            }
                        }
                    }

                }
                if (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) != 0) {
                    if (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) > 0) {
                        while (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
                            BigDecimal lotQty = srReceiverList.get(0).getLotQty();
                            String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
                            BigDecimal qtyToInsert = riRecordQtyDestroyed.min(lotQty);
                            processDestroyedQTYForReceiver(qtyToInsert, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyDestroyed = riRecordQtyDestroyed.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverList.remove(0);
                            } else {
                                srReceiverList.get(0).setLotQty(lotQty);
                            }
                        }
                    } else {
                        while (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) < 0 && !srReceiverListForCorrection.isEmpty()) {
                            BigDecimal lotQty = srReceiverListForCorrection.get(0).getLotQty();
                            String hostOrderNumber = srReceiverListForCorrection.get(0).getHostOrderNumber();
                            lotQty = lotQty.multiply(new BigDecimal(-1));
                            BigDecimal qtyToInsert = riRecordQtyDestroyed.max(lotQty);
                            processDestroyedQTYForReceiver(qtyToInsert, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            riRecordQtyDestroyed = riRecordQtyDestroyed.subtract(qtyToInsert);
                            lotQty = lotQty.subtract(qtyToInsert);
                            if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
                                srReceiverListForCorrection.remove(0);
                            } else {
                                srReceiverListForCorrection.get(0).setLotQty(lotQty);
                            }
                        }
                    }

                }
            } else {
                //Insert each disposition into seperate row of G_HOST_TRANS
                //TODO - Is this a dead code ?
                if ((riRecordQtyAccepted.compareTo(BigDecimal.ZERO) != 0)) {
                    saveGHostTables(riRecordQtyAccepted, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
                }
                if(riRecordQtyRejected.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, riRecordQtyRejected, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
                }
                if(riRecordQtyMrb.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, riRecordQtyMrb, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
                }
                if(riRecordQtyScrap.compareTo(BigDecimal.ZERO) != 0) {
                    saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecordQtyScrap, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
                }
                if(riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) != 0) {
                    processDestroyedQTYForReceiver(riRecordQtyDestroyed, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
                }
            }
        } else {
            //Handle LOT, SERIAL, etc...
            boolean shouldCorrectPreviousTransaction = !("T".equals(bu.getSendOnlyCompletedReceiver()));
            Map< String, Map<String, BigDecimal> > hostOrderNumberToQtyMap = mergeRiTransactQuantityByHostOrderNumber(transactList, olRiTransactList, riTransToUpdate, shouldCorrectPreviousTransaction);
            for(String hostOrderNumber: hostOrderNumberToQtyMap.keySet()) {
                Map<String, BigDecimal> dispositionToQtyMap = hostOrderNumberToQtyMap.get(hostOrderNumber);
                for(String disposition : dispositionToQtyMap.keySet()) {
                    BigDecimal qty = dispositionToQtyMap.get(disposition);
                    //Insert MRB qty first so if there is any negative qty, then we meed to insert qty decrement before inserting qty to increment
                    if ("N".equals(disposition)) {
                        saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qty, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                    }
                }
                for(String disposition : dispositionToQtyMap.keySet()) {
                    BigDecimal qty = dispositionToQtyMap.get(disposition);
                    switch (disposition) {
                        case "A":
                            saveGHostTables(qty, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            break;
                        case "R":
                            saveGHostTables(BigDecimal.ZERO, qty, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            break;
                        case "S":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qty, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            break;
                        case "D":
                            processDestroyedQTYForReceiver(qty, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
                            break;
                        default:
                            break;
                    }
                }
            }
        }

        //If we are not inserting record in G_HOST_TRANS then do not need to insert in G_HOST_TRANS_DISP (SendOnlyCompletedReceiver is only applicable for oracle)
        if (!shouldSaveGHostTransFromRIRecord(riRecord,bu)) {
            return;
        }

        GItemMaster gItemMaster = itemDAO.getItemMasterAll(riRecord.getPartNumber(), "A", businessUnitService.getBusinessUnitList(riRecord.getBusinessUnit()) );
        boolean isDeltekInterface = MRP_TYPE.DELTEK.getValue().equals(riRecord.getHostMrpType());

        //removed this unnecessary condition-
        //if(!(isDeltekInterface &&
        //       "Receipt".equals(bu.getSerialLotAssignmentAt()))) {

            boolean isOracleInterface = MRP_TYPE.ORACLE.getValue().equals(riRecord.getHostMrpType());
            for (RiTransact riTransact : transactList) {
                if(!riTransToUpdate.contains(riTransact.getRiTransactPk())) {
                    continue;
                }
                GHostTransDisp gHostTransDisp = null;
                //gHostTransDisp = inspectionDAO.getGHostTransDisp(gHostTrans.getBusinessUnit(), gHostTrans.getTransId(), serialDTO.getSerialNum());
                //if (gHostTransDisp == null) {
                gHostTransDisp = new GHostTransDisp();
                //}
                logger.log(Level.DEBUG, "set gHostTransDisp data");
                String lotCode = "T".equals(bu.getReceiverAsLotCode()) ? riTransact.getReceiverNum() : riTransact.getLotCode();

                if(isOracleInterface) {
                    if("T".equals(bu.getOraMaterialLotTransaction()) || "T".equals(bu.getOraRiSerialTrans())) {
                        if(!(!isNullorEmpty(lotCode) && !isNull(gItemMaster) && "T".equals(gItemMaster.getTraceByLotCode())) &&
                                !(!isNullorEmpty(riTransact.getBeginningSn()) && !isNull(gItemMaster) && "T".equals(gItemMaster.getTraceBySerialNumber()))) {
                            continue;
                        }
                    } else {
                        continue;
                    }
                }
                if(!isDeltekInterface || "Receipt".equals(bu.getSerialLotAssignmentAt()) || "Accept".equals(bu.getSerialLotAssignmentAt())) {
                    if(!isNullorEmpty(riRecord.getTraceFromHost())) {
                        if(riRecord.getTraceFromHost().contains("SERIAL")) {
                            gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                        }
                        if(riRecord.getTraceFromHost().contains("LOT")) {
                            gHostTransDisp.setLotCode(lotCode);
                        }
                        if(riRecord.getTraceFromHost().contains("DATE")) {
                            gHostTransDisp.setDateCode(riTransact.getDateCode());
                        }
                        if(riRecord.getTraceFromHost().contains("HEAT")) {
                            gHostTransDisp.setHeatCode(riTransact.getHeatCode());
                        }
                        if(riRecord.getTraceFromHost().contains("TRACE")) {
                            gHostTransDisp.setTraceCode(riTransact.getTraceCode());
                        }
                    } else {
                        if("T".equals(gItemMaster.getTraceBySerialNumber())) {
                            gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                        }
                        if("T".equals(gItemMaster.getTraceByLotCode())) {
                            gHostTransDisp.setLotCode(lotCode);
                        }
                        if("T".equals(gItemMaster.getTraceByDateCode())) {
                            gHostTransDisp.setDateCode(riTransact.getDateCode());
                        }
                        if("T".equals(gItemMaster.getTraceByHeatCode())) {
                            gHostTransDisp.setHeatCode(riTransact.getHeatCode());
                        }
                        if("T".equals(gItemMaster.getTraceByTraceCode())) {
                            gHostTransDisp.setTraceCode(riTransact.getTraceCode());
                        }
                        if("T".equals(gItemMaster.getTraceByShelfLife())) {
                            gHostTransDisp.setShelfLifeExpire(riTransact.getShelfLifeExpire());
                        }
                    }
                } else {
                    if("T".equals(gItemMaster.getTraceBySerialNumber())) {
                        gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                    }
                    if("T".equals(gItemMaster.getTraceByLotCode())) {
                        gHostTransDisp.setLotCode(lotCode);
                    }
                }
                gHostTransDisp.setTranstat("R");
                gHostTransDisp.setModuleCode("RI");
                gHostTransDisp.setinspId(riRecord.getRisn());
                gHostTransDisp.setDisposition(riTransact.getAction());
                if("D".equals(gHostTransDisp.getDisposition())){
                    if("Accept".equalsIgnoreCase(bu.getMrpDispositionCode())){
                        gHostTransDisp.setDisposition("A");
                    }else{
                        gHostTransDisp.setDisposition("R");
                    }
                }
                gHostTransDisp.setQuantity(riTransact.getQtySn());
                gHostTransDisp.setBusinessUnit(riRecord.getBusinessUnit());
                gHostTransDisp.setQaOrderNumber(riRecord.getReceiverNum());
                gHostTransDisp.setHostInspId(riRecord.getHostInspId());
                gHostTransDisp.setHostSerialLotSubKey(riTransact.getHostSerialLotSubKey());
                gHostTransDisp.setHostTransQty(riTransact.getHostTransQty());
                gHostTransDisp.setSystemLot(riTransact.getSystemLot());
                gHostTransDisp.setArdNumber(riTransact.getArdNumber());
                gHostTransDisp.setHostOrderNumber(riTransact.getHostOrderNumber());
                if(!isNullorEmpty(riTransact.getBeginningSn())) {
                    gHostTransDisp.setSerialNum(riTransact.getBeginningSn());
                }
                //gHostTransDisp.setInspId(riRecord.getRisn());
                //gHostTransDisp.setShelfLifeExpire(riTransact.getShelfLifeExpire());
                if(isDeltekInterface) {
                    if(!"T".equals(bu.getUseCauseCodePaymentDisp())) {
                            gHostTransDisp.setPaymentDisp(bu.getCostpointDisposition());
                    } else {
                            gHostTransDisp.setPaymentDisp(getRiTransactPaymentDisp(riTransact, riRecord.getBusinessUnit()));
                    }
                }
                gHostTransDisp.setBusinessUnit(riRecord.getBusinessUnit());
                gHostTransDisp.setDateModified(dateUtils.getCurrentUTCDate());
                //gHostTransDisp.setgHostTransPk(gHostTransPk);
                gHostTransDisp.setgHostTrans(null);
                gHostTransDisp.setNcsn(gHostTransDisp.getNcsn() != null ? gHostTransDisp.getNcsn() : null);
                if (MRP_TYPE.TIPQA.getValue().equals(riRecord.getHostMrpType())) {
                    timeZoneConvertService.convertTimeZoneForGHostTransDisp(gHostTransDisp);
                }
                logger.log(Level.DEBUG, "save gHostTransDisp data");
                inspectionDAO.saveGHostTransDisp(gHostTransDisp);
            }

        //}
    }

    /*private void saveGHostTransGeneric ( RiRecord riRecord, List<RiTransact> transactList, List<RiTransactDTO> olRiTransactList, RiRecord oldRecord ) throws IllegalAccessException, InvocationTargetException, Exception {
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(riRecord.getBusinessUnit());
        List<InterfaceProfileToBuDTO> webInterfaceProfiles = interfaceDAO.getInterfaceProfilesForList(MRP_TYPE.getAllMRPTypes());

        if((webInterfaceProfiles.isEmpty()) || "F".equals(riRecord.getFromHost()) || !"T".equals(riRecord.getInspRequired()) ||
                "W".equals(riRecord.getInspStatus())) {
            return;
        }
        if(riRecord.getInspStatus().equals(oldRecord.getInspStatus()) &&
                ((oldRecord.getQtyAccepted() == null) ? (riRecord.getQtyAccepted() == null || riRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyAccepted().compareTo(riRecord.getQtyAccepted()) == 0)) &&
                ((oldRecord.getQtyRejected() == null) ? (riRecord.getQtyRejected() == null  || riRecord.getQtyRejected().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyRejected().compareTo(riRecord.getQtyRejected()) == 0)) &&
                ((oldRecord.getQtyMrb() == null) ? (riRecord.getQtyMrb() == null || riRecord.getQtyMrb().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyMrb().compareTo(riRecord.getQtyMrb()) == 0)) &&
                ((oldRecord.getQtyScrap() == null) ? (riRecord.getQtyScrap() == null || riRecord.getQtyScrap().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyScrap().compareTo(riRecord.getQtyScrap()) == 0)) &&
                ((oldRecord.getQtyDestroyed() == null) ? (riRecord.getQtyDestroyed() == null || riRecord.getQtyDestroyed().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyDestroyed().compareTo(riRecord.getQtyDestroyed()) == 0) )) {
            return;
        }

        BigDecimal riRecordQtyAccepted = !isNull(riRecord.getQtyAccepted()) ? riRecord.getQtyAccepted() : BigDecimal.ZERO;
        BigDecimal riRecordQtyRejected = !isNull(riRecord.getQtyRejected()) ? riRecord.getQtyRejected() : BigDecimal.ZERO;
        BigDecimal riRecordQtyMrb = !isNull(riRecord.getQtyMrb()) ? riRecord.getQtyMrb() : BigDecimal.ZERO;
        BigDecimal riRecordQtyScrap = !isNull(riRecord.getQtyScrap()) ? riRecord.getQtyScrap() : BigDecimal.ZERO;
        BigDecimal riRecordQtyDestroyed = !isNull(riRecord.getQtyDestroyed()) ? riRecord.getQtyDestroyed() : BigDecimal.ZERO;

        List<Long> riTransToUpdate = new ArrayList<>();
        //Non-serialized
        if(transactList == null || transactList.isEmpty()) {
            //if("F".equals(bu.getSendOnlyCompletedReceiver())) {
                //send the difference only
                if(!isNull(oldRecord.getQtyAccepted())) {
                    riRecordQtyAccepted = riRecordQtyAccepted.subtract(oldRecord.getQtyAccepted());
                }
                if(!isNull(oldRecord.getQtyRejected())) {
                    riRecordQtyRejected = riRecordQtyRejected.subtract(oldRecord.getQtyRejected());
                }
                if(!isNull(oldRecord.getQtyMrb())) {
                    riRecordQtyMrb = riRecordQtyMrb.subtract(oldRecord.getQtyMrb());
                }
                if(!isNull(oldRecord.getQtyScrap())) {
                    riRecordQtyScrap = riRecordQtyScrap.subtract(oldRecord.getQtyScrap());
                }
                if(!isNull(oldRecord.getQtyDestroyed())) {
                    riRecordQtyDestroyed = riRecordQtyDestroyed.subtract(oldRecord.getQtyDestroyed());
                }
            //}

            //Insert each disposition into seperate row of G_HOST_TRANS
            if(riRecordQtyMrb.compareTo(BigDecimal.ZERO) != 0) {
                saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, riRecordQtyMrb, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
            }
            if ((riRecordQtyAccepted.compareTo(BigDecimal.ZERO) != 0)) {
                saveGHostTables(riRecordQtyAccepted, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
            }
            if(riRecordQtyRejected.compareTo(BigDecimal.ZERO) != 0) {
                saveGHostTables(BigDecimal.ZERO, riRecordQtyRejected, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
            }
            if(riRecordQtyScrap.compareTo(BigDecimal.ZERO) != 0) {
                saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecordQtyScrap, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
            }
            if(riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) != 0) {
                processDestroyedQTYForReceiver(riRecordQtyDestroyed, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, null);
            }
        } else {
            //Handle LOT, SERIAL, etc...
            Map<Long, RiTransactDTO> olRiTransactByPk = olRiTransactList.stream().collect(toMap(RiTransactDTO::getRiTransactPk, Function.identity()));
            for (RiTransact riTransact : transactList) {
                BigDecimal qtySn = !isNull(riTransact.getQtySn()) ? riTransact.getQtySn() : BigDecimal.ZERO;
                String newDisposition = !isNullorEmpty(riTransact.getAction()) ? riTransact.getAction() : "";

                String oldDisposition = null;
                if(olRiTransactByPk.get(riTransact.getRiTransactPk()) != null) {
                    oldDisposition = olRiTransactByPk.get(riTransact.getRiTransactPk()).getAction();
                    oldDisposition = !isNullorEmpty(oldDisposition) ? oldDisposition : "";
                }

                //If changing disposition from A/R/N/S/D to O (Open or any other disposition) then do then insert CORRECTION
                if((!isNullorEmpty(newDisposition) && !isNullorEmpty(oldDisposition) && !newDisposition.equals(oldDisposition))) {
                    BigDecimal qtyToDecrement = qtySn.negate();
                    switch (oldDisposition) {
                        case "A":
                            saveGHostTables(qtyToDecrement, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "R":
                            saveGHostTables(BigDecimal.ZERO, qtyToDecrement, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "N":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qtyToDecrement, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "S":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToDecrement, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "D":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToDecrement, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        default:
                            break;
                    }
                }
                //Actual disposition after the CORRECTION
                //Insert into G_HOST_TRANS_DISP only if disposition changed O to A/R/N/S/D.
                if(!isNullorEmpty(newDisposition) && !newDisposition.equals(oldDisposition)) {
                    switch (riTransact.getAction()) {
                        case "A":
                            saveGHostTables(qtySn, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "R":
                            saveGHostTables(BigDecimal.ZERO, qtySn, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "N":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qtySn, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "S":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtySn, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        case "D":
                            saveGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtySn, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, riTransact.getHostOrderNumber());
                            riTransToUpdate.add(riTransact.getRiTransactPk());
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }*/

    private Map< String, Map<String, BigDecimal>> mergeRiTransactQuantityByHostOrderNumber(List<RiTransact> transactList, List<RiTransactDTO> olRiTransactList, List<Long> riTransToUpdate, boolean shouldCorrectPreviousTransaction) {
        Map<String, Map<String, BigDecimal>> hostOrderNumberToDispositionMap = new HashMap<>();
        Map<Long, RiTransactDTO> olRiTransactByPk = olRiTransactList.stream().collect(toMap(RiTransactDTO::getRiTransactPk, Function.identity()));
        for (RiTransact riTransact : transactList) {
            BigDecimal qtySn = !isNull(riTransact.getQtySn()) ? riTransact.getQtySn() : BigDecimal.ZERO;
            if(shouldCorrectPreviousTransaction) {
                String newDisposition = !isNullorEmpty(riTransact.getAction()) ? riTransact.getAction() : "";
                String oldDisposition = null;
                if (olRiTransactByPk.get(riTransact.getRiTransactPk()) != null) {
                    oldDisposition = olRiTransactByPk.get(riTransact.getRiTransactPk()).getAction();
                    oldDisposition = !isNullorEmpty(oldDisposition) ? oldDisposition : "";
                }

                if ((!isNullorEmpty(newDisposition) && !newDisposition.equals(oldDisposition))) {
                    oldDisposition = isNullorEmpty(oldDisposition) ? "N" : oldDisposition;
                    BigDecimal qtyToDecrement = qtySn.negate();
                    addToQtyMap(hostOrderNumberToDispositionMap, oldDisposition, qtyToDecrement, riTransact.getHostOrderNumber());
                    addToQtyMap(hostOrderNumberToDispositionMap, riTransact.getAction(), qtySn, riTransact.getHostOrderNumber());
                    riTransToUpdate.add(riTransact.getRiTransactPk());
                }
            } else {
                addToQtyMap(hostOrderNumberToDispositionMap, riTransact.getAction(), qtySn, riTransact.getHostOrderNumber());
                riTransToUpdate.add(riTransact.getRiTransactPk());
            }

        }
        return hostOrderNumberToDispositionMap;
    }

    private void addToQtyMap(Map<String, Map<String, BigDecimal>> riTransactQtyMap, String action, BigDecimal qty, String hostOrderNumber) {
        if(!riTransactQtyMap.containsKey(hostOrderNumber)) {
            Map<String, BigDecimal> dispositionToQty = new HashMap<>();
            riTransactQtyMap.put(hostOrderNumber, dispositionToQty);
        }
        Map<String, BigDecimal> dispositionToQty = riTransactQtyMap.get(hostOrderNumber);
        BigDecimal existingQuantity = BigDecimal.ZERO;
        if(dispositionToQty.containsKey(action)) {
            existingQuantity = dispositionToQty.get(action);
        }
        qty = existingQuantity.add(qty);
        dispositionToQty.put(action, qty);
    }

    public void saveGHostTables (BigDecimal riRecordQtyAccepted, BigDecimal riRecordQtyRejected, BigDecimal riRecordQtyMrb, BigDecimal riRecordQtyScrap, BigDecimal riRecordQtyDestroyed, RiRecord riRecord, List<RiTransact> transactList, RiRecord oldRecord, List<InterfaceProfileToBuDTO> webInterfaceProfiles, GBusinessUnit bu, String hostOrderNumber) throws IllegalAccessException, InvocationTargetException, Exception {
        List<String> buList = new ArrayList<String>();
        buList.add(riRecord.getBusinessUnit());
        GHostTrans gHostTrans = null;
        gHostTrans = new GHostTrans();
        String[] propertiesToIgnore = new String[] { "hostPoKey", "lineNumber", "useInvtAbbrv", "origLotQty" };
        copyProperties( riRecord, gHostTrans, propertiesToIgnore );
        logger.log( Level.DEBUG, "set gHostTrans data" );
        if(!isNullorEmpty(hostOrderNumber)) {
            gHostTrans.setHostOrderNumber(hostOrderNumber);
        }
        gHostTrans.setTranstat( "R" );
        gHostTrans.setModuleCode( "RI" );
        gHostTrans.setQaOrderNumber( riRecord.getReceiverNum() );
        gHostTrans.setLineNumber(riRecord.getLineNumber());
        gHostTrans.setReceiptLine(null);
//        gHostTrans.setStepOrderSub( riRecord.getStepOrderSub() );
        gHostTrans.setOpControlInspection( "F" );
        gHostTrans.setOpControlManufacturing( "F" );
        gHostTrans.setOpControlOsp( "F" );
//        gHostTrans.setOrigLotQty(riRecord.getLotQty());
        gHostTrans.setQtyAccepted(riRecordQtyAccepted);
        gHostTrans.setQtyRejected(riRecordQtyRejected);
        gHostTrans.setQtyMrb(riRecordQtyMrb);
        gHostTrans.setQtyScrap(riRecordQtyScrap);
        gHostTrans.setQtyDestroyed(riRecordQtyDestroyed);
        if(!isNullorEmpty(riRecord.getInspBy())) {
            gHostTrans.setPersonnelId(userDAO.getPersonnelId(riRecord.getInspBy()));
        }
        gHostTrans.setInspId( riRecord.getRisn() );
        gHostTrans.setDateModified( dateUtils.getCurrentUTCDate() );
        if ( "C".equals( riRecord.getInspStatus() ) ) {
            gHostTrans.setDateCompleted( riRecord.getDateCompleted() );
        } else {
            gHostTrans.setDateCompleted( null );
        }
        gHostTrans.setLocationAccept(riRecord.getLocationAccept());

        if (MRP_TYPE.SAP.getValue().equals(riRecord.getHostMrpType())) {
            Long hostPoKey = Long.valueOf(riRecord.getPoNumber());
            gHostTrans.setHostPoKey(hostPoKey);
            String inventoryUom = !isNullorEmpty(riRecord.getInventoryUom()) ? riRecord.getInventoryUom() : riRecord.getUnitOfMeasure();
            gHostTrans.setInventoryUom(inventoryUom);
        }
//
        List<GWarehouse> warehouses = warehouseDAO.getWarehouseList(buList, riRecord.getWarehouse(), null, null, null, null);
        GWarehouse warehouse = null;
        if (warehouses.size() == 1) {
            warehouse = warehouses.get(0);
            if (warehouse != null) {
                gHostTrans.setLocationReject(warehouse.getLocationReject());
                gHostTrans.setLocationMrb(warehouse.getLocationMrb());
                gHostTrans.setLocationScrap(warehouse.getLocationScrap());
                gHostTrans.setLocationDit(warehouse.getLocationDit());
                gHostTrans.setLocationAcceptBin(warehouse.getLocationAcceptBin());
                gHostTrans.setLocationRejectBin(warehouse.getLocationRejectBin());
                gHostTrans.setLocationMrbBin(warehouse.getLocationMrbBin());
                gHostTrans.setLocationScrapBin(warehouse.getLocationScrapBin());
                gHostTrans.setLocationDitBin(warehouse.getLocationDitBin());
            }
        }
        //
        if (MRP_TYPE.DELTEK.getValue().equals(riRecord.getHostMrpType())) {
            if (warehouse != null && !"C".equals(riRecord.getInspStatus()) && "T".equals(bu.getSendOnlyCompletedReceiver())) {
                String costpointQcInspectId = "";
                if (!isNullorEmpty(warehouse.getCostpointPrepend())) {
                    costpointQcInspectId = warehouse.getCostpointPrepend();
                }
                String risnString = String.valueOf(riRecord.getRisn());
                if(risnString.length() + costpointQcInspectId.length() > 10) {
                    // 40292: Truncate the RISN to remove any leading zeros and to a maximum character size of 10 minus the length of the Costpoint_PrePend
                    int availableLength = 10 - costpointQcInspectId.length();
                    costpointQcInspectId += risnString.substring(risnString.length() - availableLength);
                } else {
                    if ("T".equals(warehouse.getCostpointLeftpadRisn())) {
                        costpointQcInspectId += "00000000000000".substring(0, 10 - (costpointQcInspectId.length() + risnString.length())) + risnString;
                    } else {
                        costpointQcInspectId += riRecord.getRisn();
                    }
                }
                gHostTrans.setCostpointQcInspectId(costpointQcInspectId);
                gHostTrans.setLocationAccept(warehouse.getLocationAccept());
                gHostTrans.setLocationReject(warehouse.getLocationReject());
                gHostTrans.setLocationMrb(warehouse.getLocationMrb());
                gHostTrans.setReasonCdReject(warehouse.getReasonCdReject());
                gHostTrans.setReasonCdScrap(warehouse.getReasonCdScrap());
//                gHostTrans.setReasonCdDit(warehouse.getReasonCdDit());
                gHostTrans.setReceiptLine(riRecord.getReceiptLine());
                if(!"T".equals(bu.getUseCauseCodePaymentDisp()) || transactList.isEmpty()) {
                    logger.log( Level.DEBUG, "save gHostTrans data" );
                    inspectionDAO.saveGHostTrans( gHostTrans );
                } else {
                    saveGHostTransPerNcline(gHostTrans, riRecord);
                }

                /* records in GHostReceiverStatus & GHostTransactStatus only need to be maintained during receiverOut agent process.
                GHostReceiverStatus gHostReceiverStatus = new GHostReceiverStatus();
                gHostReceiverStatus.setRisn(riRecord.getRisn());
                gHostReceiverStatus.setQtyAccept(gHostTrans.getQtyAccepted());
                gHostReceiverStatus.setQtyMrb(gHostTrans.getQtyMrb());
                gHostReceiverStatus.setQtyReject(gHostTrans.getQtyRejected());
                gHostReceiverStatus.setQtyScrap(gHostTrans.getQtyScrap().add(gHostTrans.getQtyDestroyed()));
                gHostReceiverStatus.setDateModified(dateUtils.getCurrentSQLDate());
                gHostReceiverStatus.setBusinessUnit(gHostTrans.getBusinessUnit());
                // check if ghostalreadyexists getting duplicate record with same risn
                GHostReceiverStatus prevRecHost = inspectionDAO.getGHostReceiverStatus(gHostTrans.getBusinessUnit(), riRecord.getRisn());
                if(!isNull(prevRecHost)) {
                   gHostReceiverStatus.setGHostReceiverStatusPk(prevRecHost.getGHostReceiverStatusPk());
                }
                inspectionDAO.saveGHostReceiverStatus(gHostReceiverStatus);

                GHostTransactStatus gHostTransactStatus = new GHostTransactStatus();
                gHostTransactStatus.setRisn(riRecord.getRisn());
                gHostTransactStatus.setQtyAccept(gHostTrans.getQtyAccepted());
                gHostTransactStatus.setQtyMrb(gHostTrans.getQtyMrb());
                gHostTransactStatus.setQtyReject(gHostTrans.getQtyRejected());
                gHostTransactStatus.setQtyScrap(gHostTrans.getQtyScrap().add(gHostTrans.getQtyDestroyed()));
                gHostTransactStatus.setHostTransQty(gHostTrans.getQtyAccepted().add(
                    gHostTrans.getQtyMrb().add(
                    gHostTrans.getQtyRejected().add(
                    gHostTrans.getQtyScrap().add(
                    gHostTrans.getQtyDestroyed())))));
                gHostTransactStatus.setBusinessUnit(gHostTrans.getBusinessUnit());
                inspectionDAO.saveGHostTransactStatus(gHostTransactStatus);
                 */
            }
        /*} else if (isInterfaceBeingUsed(MRP_TYPE.ORACLE, webInterfaceProfiles, bu)) {
            if(!"C".equals(riRecord.getInspStatus()) && "T".equals(bu.getSendOnlyCompletedReceiver())) {
                return;
            } else if("C".equals(riRecord.getInspStatus()) && "T".equals(bu.getSendOnlyCompletedReceiver())) {
                //When SendOnlyCompletedReceiver is True then we need to send all quantities to host in one shot
                gHostTrans.setQtyAccepted(riRecordQtyAccepted);
                gHostTrans.setQtyRejected(riRecordQtyRejected);
                gHostTrans.setQtyMrb(riRecordQtyMrb);
                gHostTrans.setQtyScrap(riRecordQtyScrap);
                gHostTrans.setQtyDestroyed(riRecordQtyDestroyed);
            }

            logger.log( Level.DEBUG, "save gHostTrans data" );
            gHostTransPk = inspectionDAO.saveGHostTrans( gHostTrans );
        */} else {
            if (!shouldSaveGHostTransFromRIRecord(riRecord,bu)) {
                return;
            } else {
                if (MRP_TYPE.TIPQA.getValue().equals(riRecord.getHostMrpType())) {
                    timeZoneConvertService.convertTimeZoneForGHostTrans(gHostTrans);
                }
                logger.log(Level.DEBUG, "save gHostTrans data");
                inspectionDAO.saveGHostTrans(gHostTrans);
            }
        }
        //logger.log( Level.DEBUG, "gHostTransPk: " + gHostTransPk );
    }

    public RiCriteriaReqToolListResponseDTO getRiCriteriaReqToolList(RiCriteriaReqToolListRequestDTO request){
        RiCriteriaReqToolListResponseDTO response = new RiCriteriaReqToolListResponseDTO();
        List<RiCritRequiredTools> results = riCriteriaDAO.getRiCriteriaReqToolList(request.getCritCode(),
                request.getCritRev(), request.getCritSn(), request.getBusinessUnit());
        response.setRiCritRequiredToolsList(results);
        return response;
    }

    public RiCriteriaReqToolListResponseDTO getRiMultiCriteriaReqToolList(RiCriteriaMultiReqToolListRequestDTO request){
        RiCriteriaReqToolListResponseDTO response = new RiCriteriaReqToolListResponseDTO();
        List<String> critCodeList = request.getRiCriteriaReqToolDTOList().stream()
                .map(RiCriteriaReqToolDTO::getCritCode)
                .collect(Collectors.toList());
        List<Long> critSnList = request.getRiCriteriaReqToolDTOList().stream()
                .map(RiCriteriaReqToolDTO::getCritSn)
                .collect(Collectors.toList());
        List<Long> critRevList = request.getRiCriteriaReqToolDTOList().stream()
                .map(RiCriteriaReqToolDTO::getCritRev)
                .collect(Collectors.toList());
        List<RiCritRequiredTools> results = riCriteriaDAO.getRiMultiCriteriaReqToolList(critCodeList, critRevList, critSnList, request.getBusinessUnit());
        List<RiCritRequiredTools> filteredList = new ArrayList<>();
        for(RiCriteriaReqToolDTO tool: request.getRiCriteriaReqToolDTOList()) {
            List<RiCritRequiredTools> res = results.stream().filter(requiredTool ->
                            requiredTool.getCritCode().equals(tool.getCritCode()) && requiredTool.getCritSn() == tool.getCritSn()
                            && requiredTool.getCritRev() == tool.getCritRev()).collect(Collectors.toList());
            if (res != null && res.size() > 0){
                filteredList.addAll(res);
            }
        }
        response.setRiCritRequiredToolsList(filteredList);
        return response;
    }

    public RiCritReqToolsValidationResponseDTO getRiCritRequiredToolsValidationData(RICriteriaRequestDTO request) throws Throwable {
        RiCritReqToolsValidationResponseDTO response = new RiCritReqToolsValidationResponseDTO();
        //RICriteriaListResponseDTO riCriteriaListResponse = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RiSetup riSetup = riSetupDAO.getSiConfig(request.getBusinessUnit());
        List<RICriteriaRecordDTO> riCriteriaRecordList = receivingDAO.getRiCriteriaRecords(businessUnitList, request.getRisn(), "T".equals(riSetup.getReqCritApproval()), request.getInspOrigin());
        //riCriteriaListResponse = getRiCriteriaList(request);
        response.setRiCriteriaRecordList(riCriteriaRecordList);

        List<RiToolUsageDTO> tlist = riToolUsageDAO.getRiToolUsage(request.getBusinessUnit(), request.getRisn());
        response.setRiToolUsageList(tlist);

        if(riCriteriaRecordList != null && riCriteriaRecordList.size() > 0) {
            List<RiCritRequiredTools> criteriaRequiredTolsRequestDTO = new ArrayList();
            List<RiCritRequiredTools> critRequiredTools = new ArrayList<>();
            for(RICriteriaRecordDTO item : riCriteriaRecordList) {
                if(criteriaRequiredTolsRequestDTO.stream().filter(item2 ->
                        (!isNull(item.getCritCode()) ? item.getCritCode() : "").equals(!isNull(item2.getCritCode()) ? item2.getCritCode() : "")
                        && (!isNull(item.getCritSn()) ? item.getCritSn().longValue() : 0L) == item2.getCritSn()
                        && (!isNull(item.getCritRev()) ? item.getCritRev().longValue() : 0L) == item2.getCritRev()
                        && item.getBusinessUnit().equals(item2.getBusinessUnit()))
                        .collect(Collectors.toList())
                        .size() < 1) {

                    long critSn = ((item.getCritSn() != null) ? item.getCritSn().longValue() : 0L);
                    long critRev = ((item.getCritRev() != null) ? item.getCritRev().longValue() : 0L);

                    criteriaRequiredTolsRequestDTO.add(new RiCritRequiredTools(critSn, item.getCritCode(), critRev, item.getBusinessUnit()));
                }
            }

            for(RiCritRequiredTools item : criteriaRequiredTolsRequestDTO) {
                List<RiCritRequiredTools> requiredTools = riCriteriaDAO.getRiCriteriaReqToolList(item.getCritCode(), item.getCritRev(), item.getCritSn(), item.getBusinessUnit());
                if(requiredTools != null && requiredTools.size() > 0) {
                    critRequiredTools.addAll(requiredTools);
                }
            }
            response.setRiCritRequiredToolsList(critRequiredTools);
        }
        return response;
    }

    public void SaveRiSubTierAssociation(SaveRiSubTierAssociationRequestDTO request, boolean isFromInterface) throws Exception {
        List <RiSubTierAssociation> riSubTierAssociations = request.getRiSubTierAssociations();
        riSubTierAssociations.stream().filter(s -> !(isNullorEmpty(s.getSubTierName()) && isNullorEmpty(s.getSubTierNumber())))
                        .collect(Collectors.toList());
        List <RiSubTierAssociation> riSubTierAssociationsToSave = new ArrayList<>();
        List <RiSubTierAssociation> riSubTierAssociationsToDelete = new ArrayList<>();
        List <RiSubTierAssoAudit> riSubTierAssociationsAuditList = new ArrayList<>();
        Date currentDate = utilDAO.getCurrentUTCDate();

        if(request.getRiRecordRevision() == 0){
            RiRecord riRecord = receivingDAO.getRiRecordByPk(request.getRiRecordPk());
            if(riRecord != null){
                receivingDAO.saveRiRecord(riRecord);
                request.setRiRecordRevision(riRecord.getRevision());
            }
        }

        if(riSubTierAssociations != null && riSubTierAssociations.size() > 0) {
            for(RiSubTierAssociation record: riSubTierAssociations) {
                RiSubTierAssociation riAssociation = receivingDAO.getRiSubTierAssociation(record.getRiRecordPk(), record.getBusinessUnit(), record.getSubTierName(), record.getSubTierNumber());
                if( riAssociation == null ) {
                    record.setRevisedBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                    record.setDateRevised(currentDate);
                    record.setRiRecordRevision(request.getRiRecordRevision());
                    record.setRStatus("A");
                    riSubTierAssociationsToSave.add(record);
                }
            }
        }
        List <RiSubTierAssociation> prevAssociations = receivingDAO.getRiSubTierAssociationList(request.getRiRecordPk(), request.getBusinessUnit());
        if(riSubTierAssociations == null || riSubTierAssociations.isEmpty()) {
            riSubTierAssociationsToDelete = prevAssociations;
        } else {
            for(RiSubTierAssociation record: prevAssociations) {
                List<RiSubTierAssociation> l = riSubTierAssociations.stream()
                        .filter(s -> record.getSubTierNumber().equals(s.getSubTierNumber()) && record.getSubTierName().equals(s.getSubTierName())
                                && record.getBusinessUnit().equals(s.getBusinessUnit()))
                        .collect(Collectors.toList());
                if (isNull(l) || l.size() == 0) {
                    riSubTierAssociationsToDelete.add(record);
                }
            }
        }

        if(riSubTierAssociationsToDelete != null && riSubTierAssociationsToDelete.size() > 0){
            riSubTierAssociationsToDelete.forEach(item -> {
                RiSubTierAssoAudit riSubTierAssoAudit = new RiSubTierAssoAudit();
                copyProperties(item, riSubTierAssoAudit);
                riSubTierAssoAudit.setRevisedBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                riSubTierAssoAudit.setDateRevised(currentDate);
                riSubTierAssoAudit.setRiRecordRevision(request.getRiRecordRevision());
                riSubTierAssoAudit.setRStatus("I");
                riSubTierAssociationsAuditList.add(riSubTierAssoAudit);
            });
    }

        receivingDAO.saveNewRiSubTierAssociation(riSubTierAssociationsToSave, riSubTierAssociationsToDelete, riSubTierAssociationsAuditList);
    }

    public GetCustomDataCalcRunTimeDataResponseDTO getRiCustomDataCalcRunTimeData(GetCustomDataCalcRunTimeDataRequestDTO request) throws Exception {
        GetCustomDataCalcRunTimeDataResponseDTO response = new GetCustomDataCalcRunTimeDataResponseDTO();
        RiNumCustDataCalcHist riNumCustom = receivingDAO.getLatestRiNumCustomDataCalcHist(request.getRiNumResultPk());
        if(riNumCustom != null){
            RiNumCustDataCalcHistDTO responseDto = new RiNumCustDataCalcHistDTO();
            String[] propertiesToIgnore = {"customDataCalc"};
            copyProperties(riNumCustom, responseDto, propertiesToIgnore);
            Clob clobObject = riNumCustom.getCustomDataCalc();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            responseDto.setCustomDataCalc(clobString);
            response.setRiCustomData(responseDto);
        }
        return response;
    }

    public SaveRiNumCustomDataCalcHistRequestDTO saveRiNumCustomDataCalcHist(SaveRiNumCustomDataCalcHistRequestDTO req) throws Exception {
        SaveRiNumCustomDataCalcHistRequestDTO response = new SaveRiNumCustomDataCalcHistRequestDTO();
        RiNumCustDataCalcHistDTO riNumCustomDto = req.getRiNumCustDataCalcHist();
        RiNumCustDataCalcHist newRiNumCustom = new RiNumCustDataCalcHist();
        String[] propertiesToIgnore = {"customDataCalc", "riNumCustDataCalcHistPk", "revision", "dateModified", "whoModified"};
        copyProperties(riNumCustomDto, newRiNumCustom, propertiesToIgnore);
        newRiNumCustom.setRiNumCustDataCalcHistPk(0);
        newRiNumCustom.setRevision(riNumCustomDto.getRevision()+1);
        newRiNumCustom.setWhoModified(userInfo.getLoginId());
        newRiNumCustom.setDateModified(dateUtils.getCurrentUTCDate());
        RiNumCustDataCalcHist responseRiNumCustom = receivingDAO.saveRiNumCustomDataCalcHist(newRiNumCustom, riNumCustomDto.getCustomDataCalc());
        if(responseRiNumCustom != null) {
            RiNumCustDataCalcHistDTO responseDto = new RiNumCustDataCalcHistDTO();
            String[] propertiesToIgnoreUp = {"customDataCalc"};
            copyProperties(responseRiNumCustom, responseDto, propertiesToIgnoreUp);
            Clob clobObject = responseRiNumCustom.getCustomDataCalc();
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            responseDto.setCustomDataCalc(clobString);
            response.setRiNumCustDataCalcHist(responseDto);
        }
        return response;
    }

    public void addNewRiNumCustomDataCalc(InspectionPlanDTO dto, RiNumResult riNumResult, boolean isFromInterface) throws SQLException, Exception {
        long critPk = 0;
        String moduleName = "";
        String screenName = "";
        if(dto.getCritSn() != null && dto.getCritSn() > 0) {
            //This is  a specific criteria
            RiCriteria specificCriteria = receivingDAO.getRiCriteriaRecord(dto.getCritRev(), dto.getCritSn(), dto.getBusinessUnit());
            if(specificCriteria != null) {
                critPk = specificCriteria.getRiCriteriaPk();
            }
            moduleName = "RIS";
            screenName = "riSpecificCriteriaDetail";

        } else {
            //This is a common criteria
            RiCommCrit commonCriteria = receivingDAO.getRiCommCriteriaRecord(dto.getCritCode(), dto.getBusinessUnit());
            if(commonCriteria != null) {
                critPk = commonCriteria.getRiCommCritPk();
            }
            moduleName = "RIC";
            screenName = "riCommonCriteriaDetail";
        }

        GUiCustomRecords guiCustomRecord = customElementDAO.getLatestCustomRecord(critPk, moduleName);
        long customRecordPk = (guiCustomRecord != null) ?  guiCustomRecord.getGUiCustomRecordsPk() : 0;
        List<GUiRecordsToElements> recordsToElements = customElementDAO.getElementsByCustomRecord(customRecordPk, screenName);
        if(recordsToElements != null && recordsToElements.size() > 0) {
            List<Object> objectsToSave = new ArrayList();
            for(GUiRecordsToElements record: recordsToElements) {
                long gUiElementId = record.getGUiElementsPk();
                Long gUiElementRev = record.getgUiElementsRevision();
                GUiElements guiElement = customElementDAO.getGUiElementOfSpecificRevision(gUiElementId, gUiElementRev);
                if(guiElement != null && !isNullorEmpty(guiElement.getElementType()) && guiElement.getElementType().equals("customDataCalculation")) {
                    RiNumCustDataCalcHist riNumCustom = new RiNumCustDataCalcHist();
                    riNumCustom.setRiNumCustDataCalcHistPk(0);
                    riNumCustom.setWhoModified(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                    riNumCustom.setDateModified(dateUtils.getCurrentUTCDate());
                    riNumCustom.setCritFk(critPk);
                    riNumCustom.setRevision(1);
                    riNumCustom.setgUiElementsFk(guiElement.getGUiElementsPk());
                    riNumCustom.setElementId(guiElement.getElementId());
                    riNumCustom.setBusinessUnit(dto.getBusinessUnit());
                    riNumCustom.setCustomDataCalc(guiElement.getAttributes());
                    riNumCustom.setRiNumResultFk(riNumResult.getRiNumResultPk());
                    riNumCustom.setModuleName(moduleName);
                    objectsToSave.add(riNumCustom);
                }
            }
            if(objectsToSave.size() > 0) {
                customElementDAO.saveOrUpdateObjects(objectsToSave);
            }
        }
    }

    public void saveGHostTransPerNcline(GHostTrans gHostTrans, RiRecord riRecord) throws Exception {
        BigDecimal totalQty = riRecord.getLotQty();
        List<String> buList = new ArrayList<String>();
        buList.add(riRecord.getBusinessUnit());
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(riRecord.getBusinessUnit());
        List<LinkedNcDTO> linkedNcs = nonconformanceDAO.getLinkedNcRecords(riRecord.getBusinessUnit(), "RI", riRecord.getRisn());
        for(LinkedNcDTO linkedNc : linkedNcs) {
            List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(linkedNc.getNcsn(), riRecord.getBusinessUnit());
            for(NclineCls nclineCls : nclinesCls) {
                BigDecimal partQty = nclineCls.getPhysicalQty().compareTo(totalQty) <= 0 ? nclineCls.getPhysicalQty() : totalQty;
                if(partQty.compareTo(BigDecimal.ZERO) > 0) {
                    totalQty = totalQty.subtract(partQty);
                    NclineD nclineD = nonconformanceDAO.getNclineD(linkedNc.getNcsn(), riRecord.getBusinessUnit(), nclineCls.getNcLetter(), nclineCls.getLineNumber());
                    if(!isNull(nclineD)) {
                        if("DIT".equals(nclineD.getDisposition())) {
                            gHostTrans.setPaymentDisp(bu.getCostpointDitPaymentDisp());
                        } else if(!isNullorEmpty(nclineD.getCauseCode())) {
                            GCauseCodes causeCode = gCauseCodesDAO.getCauseCode(nclineD.getCauseCode(), buList);
                            if(!isNull(causeCode)) {
                                gHostTrans.setPaymentDisp(causeCode.getCostpointDisposition());
                            }
                        } else {
                            gHostTrans.setPaymentDisp(bu.getCostpointDisposition());
                        }
//                        gHostTrans.setOrigLotQty(partQty);
                        GHostTrans gHostTransCopy = new GHostTrans();
                        copyProperties(gHostTrans, gHostTransCopy);
                        inspectionDAO.saveGHostTrans(gHostTransCopy);
                    }
                }
            }
        }
    }

    public String getRiTransactPaymentDisp(RiTransact riTransact, String businessUnit) {

        if (riTransact != null && riTransact.getRiNcsn() != null) {
            List<String> buList = new ArrayList<String>();
            buList.add(businessUnit);
            List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(riTransact.getRiNcsn(), businessUnit);
            List<NclineD> nclinesD = new ArrayList<>();
            for (NclineCls nclineCls : nclinesCls) {
                if (nclineCls.getPhysicalQty().compareTo(BigDecimal.ZERO) > 0) {
                    NcSerialCls ncSerialCls = nonconformanceDAO.getNcSerialCls(riTransact.getRiNcsn(), nclineCls.getNcLetter(), businessUnit, nclineCls.getLineNumber());
                    NcSerialMaster ncSerialMaster = nonconformanceDAO.getNcSerialMaster(ncSerialCls.getNcTransactSn(), businessUnit);
                    if (((isNull(riTransact.getLotCode()) && isNull(ncSerialMaster.getLotCode())) ||
                            (!isNull(riTransact.getLotCode()) && riTransact.getLotCode().equals(ncSerialMaster.getLotCode()))) &&
                            ((isNull(riTransact.getDateCode()) && isNull(ncSerialMaster.getDateCode()))) ||
                            (!isNull(riTransact.getDateCode()) && riTransact.getDateCode().equals(ncSerialMaster.getDateCode())) &&
                                    ((isNull(riTransact.getHeatCode()) && isNull(ncSerialMaster.getHeatCode()))) ||
                            (!isNull(riTransact.getHeatCode()) && riTransact.getHeatCode().equals(ncSerialMaster.getHeatCode())) &&
//                        ((isNull(riTransact.getTraceCode()) && isNull(ncSerialMaster.getTraceCode()))) ||
//                        (!isNull(riTransact.getTraceCode()) && riTransact.getTraceCode().equals(ncSerialMaster.getTraceCode())) &&
                                    ((isNull(riTransact.getBeginningSn()) && isNull(ncSerialMaster.getSn()))) ||
                            (!isNull(riTransact.getBeginningSn()) && riTransact.getTraceCode().equals(ncSerialMaster.getSn()))) {
//                if(!isNull(riTransact.getBeginningSn()) && riTransact.getTraceCode().equals(ncSerialMaster.getSn())) {
                        nclinesD.add(nonconformanceDAO.getNclineD(riTransact.getRiNcsn(), businessUnit, nclineCls.getNcLetter(), nclineCls.getLineNumber()));
                    }
                }
            }
            for (NclineD nclineD : nclinesD) {
                if ("DIT".equals(nclineD.getDisposition())) {
                    return businessUnitDao.getGBusinessUnit(businessUnit).getCostpointDitPaymentDisp();
                }
            }
            for (NclineD nclineD : nclinesD) {
                if (!isNullorEmpty(nclineD.getCauseCode())) {
                    GCauseCodes causeCode = gCauseCodesDAO.getCauseCode(nclineD.getCauseCode(), buList);
                    if (!isNull(causeCode)) {
                        return causeCode.getCostpointDisposition();
                    }
                }
            }
        }
        return businessUnitDao.getGBusinessUnit(businessUnit).getCostpointDisposition();
    }

    @Transactional
    public RICriteriaListResponseDTO uploadRiCriteriaResults(QIFUploadDTO request) throws Exception, Throwable {
        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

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
            response.setMessage("INVALID_QIF_RESULT_FILE");
            return response;
        }

        doc.getDocumentElement().normalize();

        RIInspectSaveRequestDTO criteriaSaveRequest = new RIInspectSaveRequestDTO();

        List<RICriteriaRecordDTO> inspectionCriteriaList = new ArrayList();

        RiRecord riRecord = receivingDAO.getRiRecord(request.getBusinessUnit(), request.getRisn(), null);

        RiSetup riSetup = riSetupDAO.getSiConfig(request.getBusinessUnit());

        QIFMeasurementResponseDTO measurementResponse = qifService.getQIFMeasurementData(doc);

        List<QIFMeasurementDataDTO> measurementDataList = measurementResponse.getMeasurementDataList();
        Map<String, Long> passQuantities = measurementResponse.getPassQuantities();
        Map<String, Long> failQuantities = measurementResponse.getFailQuantities();

        StringBuilder missingCriteria = new StringBuilder();

        Map<String, RiCriteria> specificCriteriaDataMap = new HashMap();
        RiCriteria specificCriteriaData;
        Long critSn;

        for ( int i = 0; i < measurementDataList.size(); i++ ) {
            //first check to make sure all the measurement have matching Specific Criteria
            QIFMeasurementDataDTO measurementData = measurementDataList.get(i);

            String critCode = measurementData.getCritCode();
            String partNumber = null;
            String supplier = null;
            String partRevision = null;
            String customerNumber = null;
            String siteCode = null;
            String manufacturer = null;
            String poNumber = null;
            Long poLine = null;
            if ( !isNullorEmpty(riRecord.getPartNumber())) {
                partNumber = riRecord.getPartNumber();
            }
            if ( !isNullorEmpty(riRecord.getSupplier())) {
                supplier = riRecord.getSupplier();
            }
            //When adding specific criteria to the system, if Ignore Part Revision is active, the part revision
            //on the criteria is set to the default specified in the setup parameters.  If the default is blank
            //the part revision is set to N/A.  We need to use the same logic here when retrieving the criteria.
            //Even if the RI Record has a part revision, if the system is setup to ignore part revision, we need
            //to use the default specified in the setup parameters.  If the default is blank we need to use N/A.
            if ( !isNullorEmpty(riRecord.getPartRevision()) && "F".equals(riSetup.getIgnorePartRev())) {
                partRevision = riRecord.getPartRevision();
            } else {
                if ( !isNullorEmpty(riSetup.getSubstPartRev())) {
                    partRevision = riSetup.getSubstPartRev();
                } else {
                    partRevision = "N/A";
                }
            }
            if ( !isNullorEmpty(riRecord.getCustomerNumber())) {
                customerNumber = riRecord.getCustomerNumber();
            }
            if ( !isNullorEmpty(riRecord.getSiteCode())) {
                siteCode = riRecord.getSiteCode();
            }
            if ( !isNullorEmpty(riRecord.getManufacturer())) {
                manufacturer = riRecord.getManufacturer();
            }
            if ( !isNullorEmpty(riRecord.getPoNumber())) {
                poNumber = riRecord.getPoNumber();
            }
            if ( riRecord.getLineNumber() != null) {
                poLine = riRecord.getLineNumber();
            }

            specificCriteriaData = riCriteriaDAO.getRiSpecificCritForImport(critCode, partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer,
                    poNumber, poLine, request.getBusinessUnit());

            if(!isNull(specificCriteriaData)){
                specificCriteriaDataMap.put(measurementData.getCritCode(), specificCriteriaData);
            } else {
                if (missingCriteria.length() == 0) {
                    missingCriteria.append("Unable to Import all Criteria Results. The following Specific Criteria could not be found: ");
                }
                missingCriteria.append("\n");
                missingCriteria.append(measurementData.getCritCode());
            }
        }

        if (missingCriteria.length() > 0) {
            response.setMessage(missingCriteria.toString());
            return response;
        }


        for ( int i = 0; i < measurementDataList.size(); i++ ) {
            //now populate all the data
            QIFMeasurementDataDTO measurementData = measurementDataList.get(i);

            RICriteriaRecordDTO riCriteriaData = new RICriteriaRecordDTO();

            critSn = specificCriteriaDataMap.get(measurementData.getCritCode()).getCritSn();
            RiResult riResult = riResultDAO.getRiResult(request.getBusinessUnit(), riRecord.getRisn(), measurementData.getCritCode(), critSn, "S");

            if (riResult != null) {
                copyProperties(riResult, riCriteriaData);
            } else {
                //we need to add the criteria to the inspection
                specificCriteriaData = specificCriteriaDataMap.get(measurementData.getCritCode());

                RICriteriaInsertRequestDTO criteriaInsertRequest = new RICriteriaInsertRequestDTO();
                criteriaInsertRequest.setSpecificCriteria(specificCriteriaData);
                criteriaInsertRequest.setBusinessUnit(request.getBusinessUnit());
                criteriaInsertRequest.setRisn(request.getRisn());

                copyProperties(specificCriteriaData, riCriteriaData);

                RICriteriaListResponseDTO insertedCriteria = this.addCritToInspection(criteriaInsertRequest);
                riResult = riResultDAO.getRiResult(insertedCriteria.getRiCriteriaRecords().get(0).getRiResultPk());
                copyProperties(riResult, riCriteriaData);
            }

            if (specificCriteriaDataMap.containsKey(measurementData.getCritCode())){
                riCriteriaData.setMeasurementType(specificCriteriaDataMap.get(measurementData.getCritCode()).getMeasurementType());
            }

            RiNumResult riNumResultRequest = new RiNumResult();

            riNumResultRequest.setRisn(riRecord.getRisn());
            riNumResultRequest.setCritCode(measurementData.getCritCode());
            riNumResultRequest.setCritSn(!isNull(critSn) ? critSn : 0L);
            if ( !isNullorEmpty(measurementData.getSerialNumber())) {
                riNumResultRequest.setSerialNum(measurementData.getSerialNumber());
            }
            if ( !isNullorEmpty(riCriteriaData.getMeasurementType())) {
                riNumResultRequest.setMeasurementType(riCriteriaData.getMeasurementType());
            }
            riNumResultRequest.setBusinessUnit(request.getBusinessUnit());

            RiNumResult riNumResultData = riResultDAO.getRiNumResultForImport(riNumResultRequest);

            copyProperties(riNumResultData, riCriteriaData);

            riCriteriaData.setLoginId(request.getLoginId());
            riCriteriaData.setWhoModified(request.getLoginId());

            if ( !isNullorEmpty(measurementData.getSerialNumber())) {
                riCriteriaData.setSerialNum(measurementData.getSerialNumber());
                riCriteriaData.setPassQty(new BigDecimal(measurementData.getPassQty()));
                riCriteriaData.setFailQty(new BigDecimal(measurementData.getFailQty()));
            } else {
                if (passQuantities != null && passQuantities.containsKey(measurementData.getCritCode())) {
                    riCriteriaData.setPassQty(new BigDecimal(passQuantities.get(measurementData.getCritCode())));
                }
                if (failQuantities != null && failQuantities.containsKey(measurementData.getCritCode())) {
                    riCriteriaData.setFailQty(new BigDecimal(failQuantities.get(measurementData.getCritCode())));
                }
            }

            riCriteriaData.setOperationStatus(riSetup.getDfltCritStatus());

            if ("A".equals(riCriteriaData.getMeasurementType()) &&
                    ("PASS".equals(measurementData.getAttribute()) ||
                    "FAIL".equals(measurementData.getAttribute()))) {
                riCriteriaData.setAttribute(measurementData.getAttribute());
            }

            if ("V".equals(riCriteriaData.getMeasurementType())){
                riCriteriaData.setMeasure(new BigDecimal(measurementData.getMeasure()));
            }

            inspectionCriteriaList.add(riCriteriaData);
        }

        criteriaSaveRequest.setBusinessUnit(request.getBusinessUnit());
        criteriaSaveRequest.setRisn(request.getRisn());
        criteriaSaveRequest.setRiCriteriaRecords(inspectionCriteriaList);

        this.saveUploadedCriteriaList(criteriaSaveRequest);

        return response;

    }

     public RICriteriaListResponseDTO saveUploadedCriteriaList(RIInspectSaveRequestDTO req) throws Exception {
         RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();

         for ( RICriteriaRecordDTO riCriteriaRecord : req.getRiCriteriaRecords()) {
             RiResult riResult = riResult = riResultDAO.getRiResult(riCriteriaRecord.getRiResultPk());
             copyProperties(riCriteriaRecord, riResult);
             Date currentDBDate = dateUtils.getCurrentUTCDate();
             riResult.setRevisionDate( currentDBDate );
             riResult.setRevision(riResult.getRevision() + 1L);
             riResultDAO.saveRiResult(riResult);

             RiNumResult riNumResult = riResultDAO.getRiNumResult(riCriteriaRecord.getRiNumResultPk());
             copyProperties(riCriteriaRecord, riNumResult);
             riNumResult.setDateModified(currentDBDate);
             riResultDAO.saveRiNumResult(riNumResult);
         }

         return response;
     }

     public AssociatedSubTierListResponseDTO getAssociatedSupplierSubtiersList(AssociatedSubTierListRequestDTO req) throws Exception {
         List<RiSubTierAssociation>  riSubTierAssociationRecords = receivingDAO.getRiSubTierAssociationList(req.getRiRecordPk(), req.getBusinessUnit());
         AssociatedSubTierListResponseDTO response = new AssociatedSubTierListResponseDTO(riSubTierAssociationRecords);
         return response;
     }

    @Transactional
    public TcmInventoryListResponseDTO getTcmInventoryListForRiTransacts(RITransactInventoryRequestDTO req) throws Exception {
        TcmInventoryListResponseDTO response = new TcmInventoryListResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        ItemMasterRequestDTO imReq = new ItemMasterRequestDTO();
        imReq.setBusinessUnit(req.getBusinessUnit());
        imReq.setPartNumber(req.getPartNumber());
        ItemMasterResponseDTO imResp = itemMasterService.getItemMaster(imReq);
        ItemMasterDTO itemMaster = imResp.getItemMaster();

        List<TcmInventory> result = new ArrayList<>();
        RiRecord riRecord = receivingDAO.getRiRecord(session, req.getBusinessUnit(), 0, req.getReceiverNum());

        if(!isNull(itemMaster.getWarnDaysPastManufacture()) && itemMaster.getWarnDaysPastManufacture() > 0 && riRecord.getDateRec() != null) {
            List<RiTransactDTO> transList = riTransactDAO.getRiTransactList(session, req.getBusinessUnit(), req.getReceiverNum());

            List<String> invNameList = transList.stream().filter(trans -> StringUtils.isNotEmpty(trans.getInventoryItemNumber()))
                    .map(trans -> trans.getInventoryItemNumber()).collect(Collectors.toList());

            if(!invNameList.isEmpty()) {

                List<String> buList = businessUnitService.getBusinessUnitList(session, req.getBusinessUnit());
                long recTime = riRecord.getDateRec().getTime();
                long diffMax = itemMaster.getWarnDaysPastManufacture() * 1000 * 60 * 60 * 24;
                List<TcmInventory> invList = tcmInventoryDAO.getTcmInventoryList(session, buList, req.getPartNumber(), invNameList);
                for ( TcmInventory inv : invList ) {
                    if ( inv.getManufactureDate() != null ) {
                        long manTime = inv.getManufactureDate().getTime();
                        long diff = recTime - manTime;
                        if ( diff > diffMax) {
                            result.add(inv);
                        }
                    }
                }
            }
        }

        response.setInventoryList(result);
        return response;
    }

    public BaseDTO SaveRiSubtierSuppliers(SaveRiSubtierSuppliersRequestDTO request){
        BaseDTO response = new BaseDTO();
        List<SubtierSupplierAddDTO> subtierSupplierAddDTOs = request.getSubtierSupplierList();
        for(SubtierSupplierAddDTO record : subtierSupplierAddDTOs){
            GVendor gVendor = gVendorDAO.getGVendor( record.getSupplierNumber(), record.getBusinessUnit() );
            GVendorSites gVendorSites = gVendorSitesDAO.getVendorDetails(record.getBusinessUnit(), record.getSiteCode(), record.getSupplierNumber());
            if(!isNull(gVendor) && !isNull(gVendorSites)){
                GVendorSubtiers gVendorSubtiers = gVendorSubtiersDAO.getGVendorSubtiersRecord(gVendor, gVendorSites);
                if(isNull(gVendorSubtiers)){
                    long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(gVendorSites.getVNumber(), gVendorSites.getBusinessUnit());
                    gVendorSubtiersDAO.CreateSubtierLink(gVendorSites.getGVendorSitesPk(), gVendor.getGVendorPk(), latestSupplierRevision);
                }
            }
        }
        return response;
    }

    /* private boolean isInterfaceBeingUsed(MRP_TYPE mrpType, List<InterfaceProfileToBuDTO> webInterfaceProfiles, GBusinessUnit businessUnit) {
        boolean result = false;
        String mrpTypeValue = mrpType.getValue();
        for(InterfaceProfileToBuDTO webInterfaceProfile : webInterfaceProfiles) {
            if(mrpTypeValue.equals(webInterfaceProfile.getMrpType()) && businessUnit.getBusinessUnit().equals(webInterfaceProfile.getBusinessUnit())){
                result = true;
                break;
            }
        }
        if(webInterfaceProfiles.isEmpty()) {
            result = (mrpTypeValue.equals(businessUnit.getInterfaceType()) || mrpTypeValue.equals(businessUnit.getSecInterfaceType()));
        }
        return result;
    } */

    private void peformOpearionsToSkipRI(RiRecord riRecord, String businessUnit, RiRecord oldRiRecord) throws Exception{
        List<RiTransact> riTransList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), businessUnit);
        saveGHostTrans ( riRecord, riTransList, new ArrayList<>(), oldRiRecord );
    }

    @Transactional
    public ReprocessForAutomationRespDTO reprocessForAutomation(ReprocessForAutomationReqDTO req) throws Throwable {
        ReprocessForAutomationRespDTO response = new ReprocessForAutomationRespDTO();
        Map<String, String> automatedReceivers = new HashMap<>();
        Map<String, String> notAutomatedReceivers = new HashMap<>();
        List<String> receiverToProcess = req.getInspectionList();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(req.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        List<String> leftOverAfterAutomationBasedonCertification = new ArrayList<>();
        List<String> incompleteProcessList = new ArrayList<>();
        buList.add(req.getBusinessUnit());
        boolean receiverAutomated;
        if (gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }

        RiSetup riSetup = riSetupDAO.getSiConfig(req.getBusinessUnit());

        if(receiverToProcess != null && !receiverToProcess.isEmpty()) {
            if(gBusinessUnit == null || "F".equals(gBusinessUnit.getAutoProcessRiSrcClose()) && "F".equals(gBusinessUnit.getAutoProcessRiSkipClose()) && "F".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
                response.setMessage("BU_PARAM_FOR_RI_AUTOMATION_BASED_ON_SI_NOT_ENABLED");
            } else {

                for (String receiverNumber : receiverToProcess) {
                    RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), 0, receiverNumber);
                    if(!"W".equals(riRecord.getInspStatus())) {
                        notAutomatedReceivers.put(riRecord.getReceiverNum(), "ONE_OR_MORE_RI_AT_STATUS_W_FOR_AUTOMATION");
                        continue;
                    }
                    //Do not automate if traceability required
                    if("T".equals(gBusinessUnit.getAutoProcessCheckItemTrace()) && !isReceiverTracebilityMeetItemMasterTracebility(riRecord)) {
                        notAutomatedReceivers.put(riRecord.getReceiverNum(), "RECEIPT_WITH_MISSING_TRACEABILITY");
                        continue;
                    }
                    //Check for FAI
                    boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
                    if(isFaiRequired) {
                        notAutomatedReceivers.put(riRecord.getReceiverNum(), "RECEIPT_QUALIFIES_FOR_FAI");
                    }
                    if(isFaiRequired) {
                        continue;
                    }
                    //Check if it qualifies for automation based on certification
                    //process RI Record to completion
                    if("T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
                        boolean supplierCertified = isSupplierCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
                        boolean partNonCertified = !isReceiverPartCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()), "T".equals(gBusinessUnit.getHostOrganizationAslEnabled()), supplierCertified);
                        if(supplierCertified || !partNonCertified) {
                            if("T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF()) && supplierCertified && partNonCertified) {
                                //Do not automate and check for another eligibility
                                leftOverAfterAutomationBasedonCertification.add(riRecord.getReceiverNum());
                            } else {
                                //Automate
                                receiverAutomated = this.closeRiByAutomation(riRecord, null, buList, automatedReceivers, notAutomatedReceivers, gBusinessUnit.getAutoProcessSkipTraceable(), "CERTIFIED_SUP_PART", false, riSetup, null);
                            }
                        } else {
                            //Do not automate and check for another eligibility
                            leftOverAfterAutomationBasedonCertification.add(riRecord.getReceiverNum());
                        }
                    } else {
                        //Do not automate and check for another eligibility
                        leftOverAfterAutomationBasedonCertification.add(riRecord.getReceiverNum());
                    }
                }


                if(leftOverAfterAutomationBasedonCertification != null && !leftOverAfterAutomationBasedonCertification.isEmpty()) {
                    //Auto completion based on source inspection
                    Set<String> automateRiFromSi = new HashSet<>();
                    Set<String> processedRi = new HashSet<>();

                    for (String receiverNumber : leftOverAfterAutomationBasedonCertification) {

                            //process RI Record to completion
                            RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), 0, receiverNumber);
                            if("S".equals(riRecord.getInspOrigin())) {
                                automateRiFromSi.add(riRecord.getReceiverNum());
                                continue;
                            } else {
                                processedRi.add(riRecord.getReceiverNum());
                            }
                            //Find matching source inspection
                            List<RiRecord> matchedSourceInspections = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(), riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty(), "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
                            if (matchedSourceInspections.isEmpty()) {
        //                        notAutomatedReceivers.put(riRecord.getReceiverNum(), "MATCHING_SOURCE_INSPECTION_NOT_FOUND");
                                incompleteProcessList.add(riRecord.getReceiverNum());
                            } else {

                                //Check for FAI
                                boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
                                if(isFaiRequired) {
                                    notAutomatedReceivers.put(riRecord.getReceiverNum(), "RECEIPT_QUALIFIES_FOR_FAI");
                                }
                                if(isFaiRequired) {
                                    continue;
                                }

                                if (matchedSourceInspections.size() > 0) {
                                    RiRecord sourceInspection = matchedSourceInspections.get(0);

                                    //Close RI after all conditions are met for completion
                                    receiverAutomated = this.closeRiByAutomation(riRecord, sourceInspection, buList, automatedReceivers, notAutomatedReceivers, gBusinessUnit.getAutoProcessSkipTraceable(), "SOURCE_INSPECTION", false, riSetup, null);

                                    if(receiverAutomated) {
                                        //Update qty in source inspection which are consumed
                                        BigDecimal srcRemainQty = sourceInspection.getSrcRmainQtyAcpt().subtract(riRecord.getLotQty());
                                        sourceInspection.setSrcRmainQtyAcpt(srcRemainQty);
                                        if(srcRemainQty.compareTo(BigDecimal.ZERO) <= 0) {
                                            sourceInspection.setSrcFullyReceived("T");
                                        }
                                        receivingDAO.saveOrUpdate(sourceInspection);
                                    }
                                }
                            }
                        //Handle special case.....do this only for automation based on matching completed Source Inspection
                        if(!automateRiFromSi.isEmpty()) {
                            this.handleAutomationFromSi(gBusinessUnit.getBusinessUnit(), automateRiFromSi, automatedReceivers, notAutomatedReceivers, processedRi, riSetup, buList, gBusinessUnit.getAutoProcessSkipTraceable());
                        }

                    }
                }

                if(incompleteProcessList != null && !incompleteProcessList.isEmpty()) {
                    String buForRiMaster;
                    if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
                        buForRiMaster = gBusinessUnit.getParentBu();
                    } else {
                        buForRiMaster = gBusinessUnit.getBusinessUnit();
                    }
                    for (String receiverNumber : incompleteProcessList) {
                        if("T".equals(riSetup.getSkipactive())) {
                            RiRecord riRecord = receivingDAO.getRiRecord(req.getBusinessUnit(), 0, receiverNumber);
                            RiMaster riMaster = getRiMaster(riRecord, riSetup, buForRiMaster, gBusinessUnit.getActivateSupplierBySiteCode(), "S");

                            //Check for FAI
                            boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
                            if(isFaiRequired) {
                                notAutomatedReceivers.put(riRecord.getReceiverNum(), "RECEIPT_QUALIFIES_FOR_FAI");
                            }
                            if(isFaiRequired) {
                                continue;
                            }
                            this.processSkipLotReceiverAutomation(receiverNumber, riRecord, riMaster, automatedReceivers, notAutomatedReceivers, gBusinessUnit, buForRiMaster, false, riSetup);

//                            if (riRecord != null && "R".equals(riRecord.getInspOrigin()) && riMaster != null && "T".equals(riMaster.getUseAsSkipLot()) && riMaster.getQualLotsReq() != null && riMaster.getQualLotsReq() > -1) {
//                                Long qlotComplete = riMaster.getQualLotsCompl() != null ? riMaster.getQualLotsCompl() : 0;
//                                Long lotsSkipped = riMaster.getLotsSkipped() != null ? riMaster.getLotsSkipped() : 0;
//                                Long skipLots = riMaster.getSkipFrequency() != null ? riMaster.getSkipFrequency() : 0;
//                                if (qlotComplete >= riMaster.getQualLotsReq() && lotsSkipped < skipLots) {
//                                    //Close RI after all conditions are met for completion
//                                    boolean receiverAutomated = this.closeRiByAutomation(riRecord, null, buList, automatedReceivers, notAutomatedReceivers, gBusinessUnit.getAutoProcessSkipTraceable());
//
//                                    if(receiverAutomated) {
//                                        riMaster.setLotsSkipped((riMaster.getLotsSkipped() != null) ? (riMaster.getLotsSkipped() + 1L) : 1L);
//                                        riMaster.setLastSkipDate(dateUtils.getCurrentUTCDate());
//                                        riMaster.setLastSkipSn(riRecord.getRisn());
//                                        riMasterDAO.saveRiMaster(riMaster, userInfo.getLoginId());
//                                    }
//                                } else {
//                                    notAutomatedReceivers.put(riRecord.getReceiverNum(), "SKIP_LOT_NOT_ELIGIBLE");
//                                }
//                            } else {
//                                notAutomatedReceivers.put(riRecord.getReceiverNum(), "SKIP_LOT_NOT_ELIGIBLE");
//                            }
                        } else {
                            notAutomatedReceivers.put(receiverNumber, "SKIP_LOT_NOT_ACTIVATED_RI_SETUP");
                        }
                    }
                }
            }
        } else {
            response.setMessage("SELECT_ATLEAST_ONE_RECORD_TO_PROCESS");
        }
        response.setAutomatedReceivers(automatedReceivers);
        response.setNotAutomatedReceiver(notAutomatedReceivers);
        return response;
    }

    @Transactional
    public void handleAutomationFromSi(String businessUnit, Set<String> sourceInspectionToProcess, Map<String, String> automatedReceivers, Map<String, String> notAutomatedReceivers, Set<String> alreadyProcessedRi, RiSetup riSetup, List<String> buList, String autoProcessSkipTraceable) throws Throwable {
        for (String sourceInspectionNumber : sourceInspectionToProcess) {
            RiRecord sourceInspection = receivingDAO.getRiRecord(businessUnit, 0, sourceInspectionNumber);
            if("C".equals(sourceInspection)) {//Do not process if not complted
                notAutomatedReceivers.put(sourceInspection.getReceiverNum(), "SI_AT_STATUS_C_FOR_AUTOMATION");
            } else {
                if(sourceInspection.getSrcRmainQtyAcpt() == null || sourceInspection.getSrcRmainQtyAcpt().compareTo(BigDecimal.ZERO) == 0) {//do not process if SrcRmainQtyAcpt not enough
                    notAutomatedReceivers.put(sourceInspection.getReceiverNum(), "SI_DO_NOT_HAVE_REMAINING_QTY");
                } else {
                    List<RiRecord> matchedRiRecords = receivingDAO.getMatchingReceivingInspection(sourceInspection.getBusinessUnit(), sourceInspection.getPoNumber(), sourceInspection.getPartNumber(), sourceInspection.getSupplier(), sourceInspection.getSiteCode(), sourceInspection.getSrcRmainQtyAcpt());
                    if(matchedRiRecords.isEmpty()) {
                        notAutomatedReceivers.put(sourceInspection.getReceiverNum(), "SI_DO_NOT_HAVE_MATCHING_RECEIVER");
                    } else {
                        for(RiRecord riRecord : matchedRiRecords) {
                            if(!alreadyProcessedRi.contains(riRecord.getReceiverNum())) {
                                if(!"W".equals(riRecord.getInspStatus())) {
                                    notAutomatedReceivers.put(riRecord.getReceiverNum(), "ONE_OR_MORE_RI_AT_STATUS_W_FOR_AUTOMATION");
                                    continue;
                                } else {
                                    if(sourceInspection.getSrcRmainQtyAcpt().compareTo(riRecord.getLotQty()) >= 0) {
                                        //Check for FAI
                                        boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
                                        if (isFaiRequired) {
                                            notAutomatedReceivers.put(riRecord.getReceiverNum(), "RECEIPT_QUALIFIES_FOR_FAI");
                                        }
                                        if (isFaiRequired) {
                                            continue;
                                        }

                                        boolean receiverAutomated = this.closeRiByAutomation(riRecord, sourceInspection, buList, automatedReceivers, notAutomatedReceivers, autoProcessSkipTraceable, "SOURCE_INSPECTION", false, riSetup, null);

                                        //Close RI after all conditions are met for completion
                                        if (receiverAutomated) {
                                            //Update qty in source inspection which are consumed
                                            BigDecimal srcRemainQty = sourceInspection.getSrcRmainQtyAcpt().subtract(riRecord.getLotQty());
                                            sourceInspection.setSrcRmainQtyAcpt(srcRemainQty);
                                            if (srcRemainQty.compareTo(BigDecimal.ZERO) <= 0) {
                                                sourceInspection.setSrcFullyReceived("T");
                                            }
                                            receivingDAO.saveOrUpdate(sourceInspection);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    private boolean isFaiRequired(RiRecord riRecord, RiSetup riSetup, List<String> buList) throws Exception {
        boolean isFaiRequired = false;
        RiFaiRequestDTO faiReq = new RiFaiRequestDTO();
        faiReq.setBusinessUnit(riRecord.getBusinessUnit());
        faiReq.setPartNumber(riRecord.getPartNumber());
        faiReq.setPartRevision(!"T".equals(riSetup.getIgnorePartRev()) ? riRecord.getPartRevision() : null);
        faiReq.setVNumber(riRecord.getSupplier());
        faiReq.setSiteCode(riRecord.getSiteCode());
        faiReq.setManufacturer(riRecord.getManufacturer());
        faiReq.setIncludeMbu(false);

        List<RiFirstArticle> riFaiList = riFirstArticleDAO.getRiFaiQueryResult(faiReq, riSetup, buList, true);


        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<GItemMaster> root = criteria.from(GItemMaster.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), riRecord.getBusinessUnit()));
        predicates.add(builder.equal(root.get("partNumber"), riRecord.getPartNumber()));
        criteria.select(root.get("cotsItem")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        String partNumberIsCotsItem = session.createQuery(criteria).uniqueResult();

        if("T".equals(riSetup.getDeactivateFaiForCots()) && "T".equals(partNumberIsCotsItem)) {
            isFaiRequired = false;
        } else if((riFaiList == null || riFaiList.isEmpty()) && "T".equals(riSetup.getActivateFirstArticle())) {
            isFaiRequired = true;
        } else if((riFaiList != null && !riFaiList.isEmpty()) && "T".equals(riSetup.getActivateFirstArticle())) {
            Date reactivateDate = null;
            boolean doReactivate = false;
            boolean reactivateAfterInactivity = true;
            for (RiFirstArticle fai : riFaiList) {
                if (reactivateDate == null || (
                        (fai.getDateCompleted() != null) && fai.getDateCompleted().before(reactivateDate))) {
                    reactivateDate = fai.getDateCompleted();
                    doReactivate = "T".equals(fai.getFaiComplete()) && "T".equals(fai.getForceFiOnNextR());
                }
                if ("T".equals(fai.getFaiComplete())) {
                    if (riSetup.getNewFaiMonthsNoReceipts() != null && riSetup.getNewFaiMonthsNoReceipts() > 0) {
                        if (fai.getDateCompleted() != null) {
                            double diff = Math.floor((new Date().getTime() - fai.getDateCompleted().getTime()) / (1000 * 60 * 60 * 24 * 30));
                            if (diff < ((double) riSetup.getNewFaiMonthsNoReceipts())) {
                                reactivateAfterInactivity = false;
                            }
                        }
                    } else {
                        reactivateAfterInactivity = false;
                    }
                }
            }
            if(doReactivate || reactivateAfterInactivity) {
                isFaiRequired = true;
            }
        }

        return isFaiRequired;
    }

    @Transactional
    public boolean closeRiByAutomation(RiRecord riRecord, RiRecord sourceInspection, List<String> buList, Map<String, String> automatedReceivers, Map<String, String> notAutomatedReceivers, String autoProcessSkipTraceable, String automatedUsing, boolean isFromInterface, RiSetup riSetup, List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs) throws Throwable {
        RiRecord oldRiRecord = riRecord.clone();    //Need to do deep copy
        Session session = sessionFactory.getCurrentSession();
        RiResultSaveRequestDTO riRequest = new RiResultSaveRequestDTO();
        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);
        riRequest.setBusinessUnit(riRecord.getBusinessUnit());
        // updated what closes ri
        riRequest.setCompleteInspection(true);
        riRequest.setRiRecord(riRecord);
        riRequest.setRiFirstArticle(null);
        riRequest.setUserAcceptedWarnings(new ArrayList<>());
        riRequest.setTransactList(null);
        riRequest.setUpdatedQtyFromNc(false);
        riRequest.setUserAcceptedAllWarnings(false);
        Map<String, String[]> fails = validateRiResult(session, riSetup, riRecord, buList, riRequest, isFromInterface, false);
        if (fails.size() > 0) {
            String tempMessage = new ObjectMapper().writeValueAsString(fails);
            if(tempMessage.contains("INSPECT_REMARKS_SOFT")) {   //No need to display "Do you wish to continue?"
                tempMessage = tempMessage.replaceAll("INSPECT_REMARKS_SOFT","INSPECT_REMARKS_HARD");
            }
            if(tempMessage.contains("PURCHASING_DETAIL_WARN")) {   //No need to display "Do you wish to continue?"
                tempMessage = tempMessage.replaceAll("PURCHASING_DETAIL_WARN","PURCHASING_DETAIL_ERR");
            }
            notAutomatedReceivers.put(riRecord.getReceiverNum(), tempMessage.trim());
            return false;
        }
        // update riTransact(s)
        List<RiTransact> tlist = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
        if (tlist != null && !tlist.isEmpty()) {
            //This should have happened only if traceability is coming from host
            for (RiTransact item : tlist) {
                item.setAction("A");
                item.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            }
        }
        RITransactListRequestDTO tdto = new RITransactListRequestDTO();
        tdto.setRisn(riRecord.getRisn());
        tdto.setBusinessUnit(riRecord.getBusinessUnit());
        tdto.setTransactList(tlist);
        RITransactListResponseDTO res = saveRiTransactList(session, tdto, isFromInterface);
        if (StringUtils.isNotEmpty(res.getMessage()) && "T".equals(autoProcessSkipTraceable)) {
            //response.setMessage(res.getMessage());
            String message = null;
            if(res.getMessage().contains("TRACE_MISSING_WARN")) {   //No need to display "Do you wish to continue?"
                message = res.getMessage().replaceAll("TRACE_MISSING_WARN","TRACEABLE_REQUIRED");
            } else {
                message = res.getMessage();
            }
            notAutomatedReceivers.put(riRecord.getReceiverNum(), message);
            return false;
        } else {
            if (sourceInspection != null) {
                autoFillRiCriteriaUsingSi(riRecord, tlist, sourceInspection.getRisn(), riSetup, automationLogs);
                riRecord = receivingDAO.getRiRecord(riRecord.getBusinessUnit(), riRecord.getRisn(), null);
                riRecord.setSrcDateInserted(sourceInspection.getSrcDateInserted());
                riRecord.setSrcsn(sourceInspection.getRisn());
            }
            // updateRelation riRecord
            riRecord.setInspStatus("C");
            riRecord.setQtyAccepted(riRecord.getLotQty());
            riRecord.setQtyDestroyed(BigDecimal.ZERO);
            riRecord.setQtyMrb(BigDecimal.ZERO);
            riRecord.setQtyOpen(BigDecimal.ZERO);
            riRecord.setQtyRejected(BigDecimal.ZERO);
            riRecord.setQtyScrap(BigDecimal.ZERO);
            riRecord.setAutoReceiver("T");
            if (!isNull(itemMaster)) {
                if (!isNullorEmpty(itemMaster.getDfltLocationAccept())) {
                    riRecord.setLocationAccept(itemMaster.getDfltLocationAccept());
                } else {
                    if (!isNullorEmpty(riRecord.getWarehouse())) {
                        List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), buList);
                        if (warehouseList != null && warehouseList.size() > 0) {
                            riRecord.setLocationAccept(warehouseList.get(0).getLocationAccept());
                        }
                    }
                }
            }
            Date now = dateUtils.getCurrentUTCDate();
            riRecord.setDateCompleted(now);
            riRecord.setDateInsp(now);
            riRecord.setInspBy("system");
            receivingDAO.saveRiRecord(session, riRecord);
            nonconformanceService.processRIRecordTraceableConfigurationUpdate(riRecord, session);
        }
        if (sourceInspection != null) {
            automatedReceivers.put(riRecord.getReceiverNum(), sourceInspection.getReceiverNum());
        } else {
            if("SKIP_LOT".equals(automatedUsing)) {
                automatedReceivers.put(riRecord.getReceiverNum(), "SKIP_LOT");
            } else if ("CERTIFIED_SUP_PART".equals(automatedUsing)) {
                automatedReceivers.put(riRecord.getReceiverNum(), "CERTIFIED_SUP_PART");
            }
        }
        this.peformOpearionsToSkipRI(riRecord, riRecord.getBusinessUnit(), oldRiRecord);
        return true;
    }

    private void autoFillRiCriteriaUsingSi(RiRecord riRecord, List<RiTransact> tlist, long sourceRiSn, RiSetup riSetup, List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs) throws Throwable {
        if(!"N".equals(riSetup.getAutofillRcvrCrit())) {
            if(automationLogs != null) {
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Source Inspection Automation - Auto-Fill Matching Criteria Initiated"));
            }
            boolean matchingCriteriaFound = false;
            //Auto fill criteria based on RI setup
            RICriteriaRequestDTO req = new RICriteriaRequestDTO();
            req.setBusinessUnit(riRecord.getBusinessUnit());
            req.setCheckForAutomation(false);
            req.setFaiIncomplete("F");
            req.setIitype("L");
            req.setInitialize(true);
            req.setReinspect("F");
            req.setRisn(riRecord.getRisn());
            req.setSerialList(tlist);
            req.setSupplier(riRecord.getSupplier());
            req.setSiteCode(riRecord.getSiteCode());
            RICriteriaListResponseDTO riCriteriaResp = this.getRiCriteriaList(req, true);
            if(isNullorEmpty(riCriteriaResp.getMessage())) {
                RICriteriaRequestDTO siReq = new RICriteriaRequestDTO();
                siReq.setBusinessUnit(riRecord.getBusinessUnit());
                siReq.setRisn(sourceRiSn);
                RICriteriaListResponseDTO siCriteriaResp = this.getRiCriteriaList(siReq, true);
                if(siCriteriaResp.getRiCriteriaRecords() != null && !siCriteriaResp.getRiCriteriaRecords().isEmpty() &&
                        riCriteriaResp.getRiCriteriaRecords() != null && !riCriteriaResp.getRiCriteriaRecords().isEmpty()) {
                    Map<String, RICriteriaRecordDTO> critByRev = new HashMap<>();
                    for(RICriteriaRecordDTO siCriteria : siCriteriaResp.getRiCriteriaRecords()) {
                        critByRev.put(siCriteria.getCritCode()+"%"+siCriteria.getCritRev(), siCriteria);
                    }
                    Date currentDBDate = dateUtils.getCurrentUTCDate();
                    for(RICriteriaRecordDTO riCriteria : riCriteriaResp.getRiCriteriaRecords()) {
                        RICriteriaRecordDTO siCriteria = critByRev.get(riCriteria.getCritCode() + "%" + riCriteria.getCritRev());
                        if(siCriteria != null) {
                            matchingCriteriaFound = true;
                            if(riCriteria.getSampleSize() != null && siCriteria.getPassQty() != null) {
                                riCriteria.setPassQty(riCriteria.getSampleSize().compareTo(siCriteria.getPassQty()) < 0 ? riCriteria.getSampleSize() : siCriteria.getPassQty());
                            } else {
                                riCriteria.setPassQty(siCriteria.getPassQty());
                            }

                            if(riCriteria.getSampleSize() != null && siCriteria.getFailQty() != null) {
                                riCriteria.setFailQty(riCriteria.getSampleSize().compareTo(siCriteria.getFailQty()) < 0 ? riCriteria.getSampleSize(): siCriteria.getFailQty());
                            } else {
                                riCriteria.setFailQty(siCriteria.getFailQty());
                            }
                            riCriteria.setAttribute(siCriteria.getAttribute());
                            if (siCriteria.getMeasure() != null) {
                                riCriteria.setMeasure(siCriteria.getMeasure());
                            }
                            riCriteria.setOperationStatus("SOURCE");

                            RiResult riResult = riResult = riResultDAO.getRiResult(riCriteria.getRiResultPk());
                            copyProperties(riCriteria, riResult);
                            riResult.setRevisionDate( currentDBDate );
                            riResult.setRevision(riResult.getRevision() + 1L);
                            riResultDAO.saveRiResult(riResult);

                            RiNumResult riNumResult = riResultDAO.getRiNumResult(riCriteria.getRiNumResultPk());
                            copyProperties(riCriteria, riNumResult);
                            riNumResult.setDateModified(currentDBDate);
                            riResultDAO.saveRiNumResult(riNumResult);
                        }


                    }
                }
            }
            if(matchingCriteriaFound && automationLogs != null) {
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Auto-Fill Matching Criteria Found"));
            } else if (automationLogs != null) {
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "No Auto-Fill Matching Criteria Found"));
            }
        }
    }

    public SuccessDTO queryRecordsInRange (RiFaiRequestDTO req ) {
        SuccessDTO response = new SuccessDTO();

        boolean success = receivingDAO.hasRecordsInRange(req.getBusinessUnit(), req.getPartNumber(), req.getPartRevision(),
                req.getVNumber(), req.getSiteCode(), req.getManufacturer(), req.getDateCompleted());
        response.setSuccess(success);

        return response;
    }

    public GItemMaster getTraceabilityInformation(String businessUnit, String warehouse, String partNumber, GItemMaster itemMaster){
        GBusinessUnit gBusinessUnit = businessUnitDao.getMaxRevBusinessUnit(businessUnit);
        GItemMaster traceabilityInformation = new GItemMaster();
        GWarehouseToItemRel warehouseItemRelation = gWarehouseToItemRelDAO.getWarehouseToItemRel(businessUnit, partNumber, warehouse, null);
        if("F".equals(gBusinessUnit.getEnableWarehouseItemRel()) || warehouseItemRelation == null){
            traceabilityInformation = itemMaster;
        }else{
            copyProperties(warehouseItemRelation, traceabilityInformation);
        }
        return traceabilityInformation;
    }

    public RiSampLevel getNewCreatedRiSampLevel(long riMasterPk, String businessUnit, String planCode, String currentLevel) throws Exception {
        List<RiSampLevel> sampleRelations = new ArrayList<>();
        RiSampLevel newSampRelation = new RiSampLevel();
        newSampRelation.setBusinessUnit(businessUnit);
        newSampRelation.setPlanCode(planCode);
        newSampRelation.setrStatus("A");
        newSampRelation.setCurrLevel(currentLevel);
        newSampRelation.setUseAsSamp("T");
        newSampRelation.setDiscontinue("F");

        sampleRelations.add(newSampRelation);
        riMasterDAO.saveUpdateRiSmapleLevel(sampleRelations, riMasterPk);
        newSampRelation = receivingDAO.getRiSampLevel(riMasterPk, planCode, businessUnit);
        return newSampRelation;
    }

    public boolean isValidPlanCode(String planCode){
        return "AUTO".equals(planCode) || "Z14".equals(planCode) || "1916".equals(planCode);
    }

    public void processDestroyedQTYForReceiver(BigDecimal riRecordQtyDestroyed, RiRecord riRecord, List<RiTransact> transactList, RiRecord oldRecord, List<InterfaceProfileToBuDTO> webInterfaceProfiles, GBusinessUnit bu, String hostOrderNumber) throws Exception {
        if("Accept".equalsIgnoreCase(bu.getMrpDispositionCode())){
            saveGHostTables(riRecordQtyDestroyed, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
        }else{
            saveGHostTables(BigDecimal.ZERO, riRecordQtyDestroyed, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, transactList, oldRecord, webInterfaceProfiles, bu, hostOrderNumber);
        }
    }


    List<String >getBusinessUnitList(GBusinessUnit gBusinessUnit) {
        List<String> buList = new ArrayList();
        buList.add(gBusinessUnit.getBusinessUnit());
        if(!isNullorEmpty(gBusinessUnit.getParentBu())) {
            buList.add(gBusinessUnit.getParentBu());
        }
        return buList;
    }

//    public boolean preCheckForReceiverAutomation(RiRecord riRecord, GBusinessUnit gBusinessUnit, List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > logs) {
//        List<String> businessUnitList = this.getBusinessUnitList(gBusinessUnit);
//        GWarehouse warehouse = this.getWareHouse(riRecord.getWarehouse(), businessUnitList);
//
//        boolean isWarehousePopulated = (riRecord.getWarehouse() != null);
//        boolean isWareHouseAutoProcess = "T".equals(gBusinessUnit.getAutoProcessRiWarehouse());
//        boolean wareHouseEnabled = isWareHouseAutoProcess && isWarehousePopulated;
//        if(wareHouseEnabled) {
//            boolean warehouseExist = (warehouse != null);
//            if (!warehouseExist) {
//                return false;
//            }
//
//            boolean buAndWareHouseParametersEnabled = checkBusinessUnitAndWareHouseParamsForAutomation(gBusinessUnit, warehouse);
//            if (!buAndWareHouseParametersEnabled) {
//                return false;
//            }
//        }
//
//        RiSetup riSetup = riSetupDAO.getSiConfig(gBusinessUnit.getBusinessUnit());
//        if(riSetup == null) {
//            logs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "RI Setup Parameters could not be found, please contact your system Admin"));
//            return false;
//        }
//
//        RiRecord receiverRecord = riRecordDAO.getRiRecordByReceiver(riRecord.getReceiverNum(), gBusinessUnit.getBusinessUnit(), "A");
//        if(receiverRecord == null) {
//            logs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Could not Automate "+ riRecord.getReceiverNum() + " as it does not exist"));
//            return false;
//        }
//
//        boolean inspectionRequired = "T".equals(riRecord.getInspRequired());
//        if(!inspectionRequired) {
//            return false;
//        }
//
//        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), gBusinessUnit.getBusinessUnit());
//        boolean isFirstArticle = this.faiCheckForReceiverAutomation(riRecord, itemMaster, riSetup, gBusinessUnit);
//        if(isFirstArticle) {
//            return false;
//        }
//
//        boolean isTraceble = checkTraceabilityForAutomation(itemMaster, gBusinessUnit);
//        if(!isTraceble) {
//            return true;
//        }
//        if(!"T".equals(riRecord.getIsSerialized()) && !"T".equals(riRecord.getIsLotControlled())) {
//            return false;
//        }
//        BigDecimal traceableQty = calculateReceiverTraceableElements(riRecord);
//        return traceableQty.equals(riRecord.getLotQty());
//    }
//
//    private boolean checkBusinessUnitAndWareHouseParamsForAutomation(GBusinessUnit businessUnit, GWarehouse warehouse) {
//        boolean autoComplete = "T".equals(warehouse.getAutoCompleteReceiver()) && "T".equals(businessUnit.getAutoProcessRiWarehouse());
//
//        boolean autoProcessRi = "T".equals(businessUnit.getAutoProcessRiCertClose()) ||
//                "T".equals(businessUnit.getAutoProcessRiSkipClose()) ||
//                "T".equals(businessUnit.getAutoProcessRiSrcClose());
//        boolean riReqBaan = "T".equals(warehouse.getReqBaanAutomation());
//        boolean autoProcess = riReqBaan && autoProcessRi;
//        return autoComplete || autoProcess;
//    }
//
//    private GWarehouse getWareHouse(String warehouse, List<String> businessUnitList) {
//        List<GWarehouse> gWarehouse = warehouseDAO.getWarehouse(warehouse, businessUnitList);
//        if (gWarehouse == null || gWarehouse.isEmpty()) {
//            return null;
//        }
//        return gWarehouse.get(0);
//    }
//
//    public boolean faiCheckForReceiverAutomation(RiRecord riRecord,GItemMaster itemMaster, RiSetup riSetup, GBusinessUnit gBusinessUnit) {
//
//        boolean cotsParameterEnabled = itemMaster != null && "T".equals(itemMaster.getCotsItem()) && "T".equals(riSetup.getDeactivateFaiForCots());
//        boolean firstArticleActivated = "T".equals(riSetup.getActivateFirstArticle());
//        if(!cotsParameterEnabled || !firstArticleActivated) {
//            return false;
//        }
//
//        RiFirstArticle riFirstArticle = riFirstArticleDAO.getRiFirstArticle(riRecord.getRisn(), gBusinessUnit.getBusinessUnit());
//        if(riFirstArticle == null || "T".equals(riFirstArticle.getForceFiOnNextR()) || "T".equals(riFirstArticle.getFaiComplete())) {
//            return true;
//        }
//
//        if(riSetup.getNewFaiMonthsNoReceipts() == null || riSetup.getNewFaiMonthsNoReceipts() <= 0) {
//            return false;
//        }
//
//        Date now = dateUtils.getCurrentUTCDate();
//        Date rangeDate = DateUtils.addOrSubtractMonths(now, -riSetup.getNewFaiMonthsNoReceipts().intValue());
//        boolean hasRecordsInRange = receivingDAO.hasRecordsInRange(riRecord.getBusinessUnit(), riRecord.getPartNumber(), riRecord.getPartRevision(),
//                riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getManufacturer(), rangeDate);
//        return hasRecordsInRange;
//    }


    private boolean isReceiverTracebilityMeetItemMasterTracebility(RiRecord riRecord) {
        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), riRecord.getBusinessUnit());
        if(itemMaster == null) {
            return false;
        }
        List<RiTransact> riTransactList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
        if(riTransactList.isEmpty()) {
            if("T".equals(itemMaster.getTraceByLotCode()) ||
               "T".equals(itemMaster.getTraceByDateCode()) ||
               "T".equals(itemMaster.getTraceByReceiverNumber()) ||
               "T".equals(itemMaster.getTraceByHeatCode()) ||
               "T".equals(itemMaster.getTraceByTraceCode()) ||
               "T".equals(itemMaster.getTraceByUid()) ||
               "T".equals(itemMaster.getTraceByShelfLife())
            ) {
                return false;
            }
        } else {
            for (RiTransact riTransact : riTransactList) {
                if ("T".equals(itemMaster.getTraceByLotCode()) && isNullorEmpty(riTransact.getLotCode())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByDateCode()) && isNullorEmpty(riTransact.getDateCode())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByReceiverNumber()) && isNullorEmpty(riTransact.getReceiverNum())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByHeatCode()) && isNullorEmpty(riTransact.getHeatCode())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByTraceCode()) && isNullorEmpty(riTransact.getTraceCode())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByUid()) && isNullorEmpty(riTransact.getRawUid())) {
                    return false;
                }
                if ("T".equals(itemMaster.getTraceByShelfLife()) && isNull(riTransact.getShelfLifeExpire())) {
                    return false;
                }
            }
        }
        return true;
    }

//    private BigDecimal calculateReceiverTraceableElements(RiRecord riRecord) {
//        BigDecimal result = BigDecimal.ZERO;
//        if(riRecord.getQtyAccepted() != null) {
//            result = result.add(riRecord.getQtyAccepted());
//        }
//        if(riRecord.getQtyRejected() != null) {
//            result = result.add(riRecord.getQtyRejected());
//        }
//        if(riRecord.getQtyDestroyed() != null) {
//            result = result.add(riRecord.getQtyDestroyed());
//        }
//        if(riRecord.getQtyMrb() != null) {
//            result = result.add(riRecord.getQtyMrb());
//        }
//        if(riRecord.getQtyScrap() != null) {
//            result = result.add(riRecord.getQtyScrap());
//        }
//        return result;
//    }
//
//    private boolean checkWarehouseForReceiverAutomation(RiRecord riRecord, GBusinessUnit businessUnit) {
//        return !isNull(riRecord.getWarehouse()) &&  "T".equals(businessUnit.getAutoProcessRiWarehouse());
//
//    }

//    private boolean checkSupplierOrPartCertificationForReceiverAutomation(RiRecord riRecord, RiSetup riSetup, GBusinessUnit gBusinessUnit) {
//        boolean partCertificationStatus = false;
//        if(riSetup == null) {
//            return false;
//        }
//        GHostVendorPncert gHostVendorPncert = supplierPartCertificationsDAO.getGHostVendorPnCert(riRecord.getSupplier(),
//                riRecord.getSupplierPartNumber(), riRecord.getBusinessUnit(),riRecord.getSiteCode(), riRecord.getHostOrganization());
//        boolean supplierCertificationStatus = !isNull(gHostVendorPncert) && "T".equals(gHostVendorPncert.getCertificationFlag());
//
//        List<SrPnCert> partCertifications = supplierPartCertificationsDAO.getPartCertifications(riRecord.getSupplier(),
//                riRecord.getSiteCode(), riRecord.getBusinessUnit(), true);
//
//        for(SrPnCert srPnCert : partCertifications) {
//            partCertificationStatus = partCertificationStatus || "F".equals(srPnCert.getCertificationFlag());
//        }
//
//        boolean siteCodeEnabled = "T".equals(gBusinessUnit.getActivateSupplierBySiteCode());
//        if(siteCodeEnabled && riRecord.getSiteCode() == null) {
//            return false;
//        }
//        boolean shouldValidateSupplierPart = "T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF());
//        if (shouldValidateSupplierPart) {
//            if(!supplierCertificationStatus) {
//                return false;
//            }
//            return partCertificationStatus;
//        }
//        if("S".equals(riSetup.getUseSupOrPnCert())) {
//            return supplierCertificationStatus;
//        }
//        if("P".equals(riSetup.getUseSupOrPnCert())) {
//            return partCertificationStatus;
//        }
//        if("B".equals(riSetup.getUseSupOrPnCert())) {
//            return supplierCertificationStatus && partCertificationStatus;
//        }
//        return false;
//    }

//
//    private boolean checkSourceInspectionForAutomation(RiRecord riRecord) {
//        List<RiRecord> sourceInspectionRecords = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(),
//                riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty());
//        if(sourceInspectionRecords == null || sourceInspectionRecords.isEmpty()) {
//            return false;
//        }
//        return true;
//    }
//
    public boolean validateReceiverForAutomation(RiRecord riRecord, RiSetup riSetup, GBusinessUnit businessUnit) {
        List<String> businessUnitList = getBusinessUnitList(businessUnit);
        if("T".equals(riSetup.getManPartNumValidate())) {
            GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), riRecord.getBusinessUnit());
            if(itemMaster == null) {
                return false;
            }
        }
        if("T".equals(riSetup.getManufactrValidate())) {
            GManufacturer gManufacturer = gManufacturerDAO.getManufacturer(riRecord.getManufacturer(), businessUnitList);
            if(gManufacturer == null) {
                return false;
            }
        }
        if("T".equals(riSetup.getSupplierValidate())) {
            GVendor gVendor = gVendorDAO.getGVendor(riRecord.getSupplier(), businessUnit.getBusinessUnit());
            if(gVendor == null) {
                return false;
            }
        }
        if("T".equals(riSetup.getLocationValidate())) {
            GLocationCodes locationCodes = locationDAO.getLocation(riRecord.getLocation(),businessUnitList);
            if(locationCodes == null) {
                return false;
            }
        }
        if("T".equals(riSetup.getProjectValidate())) {
            GProject project = projectDAO.getProject(riRecord.getWdsProject(), businessUnitList);
            if(project == null) {
                return false;
            }
        }
        if("T".equals(riSetup.getFactoryValidate())) {
            GFactoryCode factoryCode = factoryDAO.getFactory(riRecord.getFactoryCode(), businessUnitList);
            if(factoryCode == null) {
                return false;
            }
        }

        if("T".equals(riSetup.getProgramValidate())) {
            GProgramCode programCode = programDAO.getProgram(riRecord.getProgramCode(), businessUnitList);
            if(programCode == null) {
                return false;
            }
        }
        return true;
    }

    public void processSkipLotReceiverAutomation(String receiverNumber, RiRecord riRecord, RiMaster riMaster, Map<String, String> automatedReceivers,
                                                 Map<String, String> notAutomatedReceivers, GBusinessUnit gBusinessUnit, String buForRiMaster, boolean isFromInterface, RiSetup riSetup) throws Throwable {
        List<String> buList = getBusinessUnitList(gBusinessUnit);
        boolean newRiMaster = false;
        if(riRecord != null && "R".equals(riRecord.getInspOrigin()) && riMaster == null && !isNullorEmpty(riRecord.getPartGroup())
                && !isNullorEmpty(riRecord.getPartGroup())) {
            RiSkipLotTmpl template = riSkipLotTmplDAO.getRiSkipLotTmpl(riRecord.getBusinessUnit(), riRecord.getPartGroup());
            //Create RI Master record from template if it does not exist
            if(template != null) {
                riMaster = new RiMaster();
                riMaster.setAllowSkipLotTmpl("T");  //Allow Automatic Updates From Skip Lot Template
                riMaster.setForceFOnNextR("F");
                riMaster.setRStatus("A");
                riMaster.setPartNumber(riRecord.getPartNumber());
                riMaster.setBusinessUnit(buForRiMaster);
                riMaster.setPartRevision(!isNull(riRecord.getPartRevision()) ? riRecord.getPartRevision() : riSetup.getSubstPartRev());
                riMaster.setPartFamily(!isNull(riRecord.getPartFamily()) ? riRecord.getPartFamily() : "N/A");
                riMaster.setManufacturer(!isNull(riRecord.getManufacturer()) ? riRecord.getManufacturer() : "N/A");
                riMaster.setSupplier(!isNull(riRecord.getSupplier()) ? riRecord.getSupplier() : "N/A");
                riMaster.setSiteCode(!isNull(riRecord.getSiteCode()) ? riRecord.getSiteCode() : userInfo.getDefaultSiteCode());
                riMaster.setUseAsSkipLot("T");  //Record Used In Skip Lot Checking
                riMaster.setUseAsFirstRcpt("F");
                riMaster.setSkipFrequency(template.getSkipFrequency());
                riMaster.setOverrideDays(template.getOverrideDays());
                riMaster.setQualLotsReq(template.getQualLotsReq());
                riMasterDAO.saveRiMaster(riMaster, isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                newRiMaster = true;
            }
        }
        if (riRecord != null && "R".equals(riRecord.getInspOrigin()) && riMaster != null && "T".equals(riMaster.getUseAsSkipLot()) && riMaster.getQualLotsReq() != null && riMaster.getQualLotsReq() > -1) {
            if(!newRiMaster && !isNullorEmpty(riRecord.getPartGroup()) && "T".equals(riMaster.getAllowSkipLotTmpl())) {
                applySkipLotTemplateUpdatesIntoRiMaster(null, riMaster, riRecord.getPartGroup(), riRecord.getBusinessUnit(), isFromInterface);
            }
            Long qlotComplete = riMaster.getQualLotsCompl() != null ? riMaster.getQualLotsCompl() : 0;
            Long lotsSkipped = riMaster.getLotsSkipped() != null ? riMaster.getLotsSkipped() : 0;
            Long skipLots = riMaster.getSkipFrequency() != null ? riMaster.getSkipFrequency() : 0;
            Date currentDate = dateUtils.getCurrentUTCDate();
            Long numberOfDays = riMaster.getLastInspection() != null ? dateUtils.differenceInDays(riMaster.getLastInspection(), currentDate) : 0;

            if (qlotComplete >= riMaster.getQualLotsReq() && lotsSkipped < skipLots && (riMaster.getLastInspection() == null || riMaster.getOverrideDays() == null || riMaster.getOverrideDays() == 0 || (numberOfDays <= riMaster.getOverrideDays()))) {
                //Close RI after all conditions are met for completion
                boolean receiverAutomated = this.closeRiByAutomation(riRecord, null, buList, automatedReceivers, notAutomatedReceivers, gBusinessUnit.getAutoProcessSkipTraceable(), "SKIP_LOT", isFromInterface, riSetup, null);

                if (receiverAutomated) {
                    Date now = dateUtils.getCurrentUTCDate();
                    riMaster.setLotsSkipped((riMaster.getLotsSkipped() != null) ? (riMaster.getLotsSkipped() + 1L) : 1L);
                    riMaster.setLastSkipDate(now);
                    riMaster.setLastSkipSn(riRecord.getRisn());
                    riMaster.setSkipDateMod(now);
                    riMaster.setSkipWhoMod(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                    riMaster.setSkipRev(riMaster.getSkipRev() + 1);
                    riMasterDAO.saveRiMaster(riMaster, isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
                }
            } else {
                notAutomatedReceivers.put(riRecord.getReceiverNum(), "SKIP_LOT_NOT_ELIGIBLE");
            }
        } else {
            notAutomatedReceivers.put(receiverNumber, "SKIP_LOT_NOT_ELIGIBLE");
        }
    }

    private boolean isAllRequiredParameterExist(RiRecord riRecord, GBusinessUnit gBusinessUnit, RiSetup riSetup, List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs ) {
        if(gBusinessUnit == null) {
            automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BusinessUnit Not found"));
            return false;
        }
        if(riSetup == null) {
            automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "RI Setup Parameters could not be found, please contact your system Admin"));
            return false;
        }

        RiRecord receiverRecord = receivingDAO.getRiRecord(riRecord.getBusinessUnit(), 0, riRecord.getReceiverNum());
        if(receiverRecord == null) {
            automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Could not Automate " + riRecord.getReceiverNum() +" as it does not exist "));
            return false;
        }
        return "T".equals(riRecord.getInspRequired());
    }

    @Transactional
    public boolean automateReceiver(RiRecord riRecord, GBusinessUnit gBusinessUnit,
                                    List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface) throws Throwable {
        boolean receiverAutomated = false;
        RiSetup riSetup = riSetupDAO.getSiConfig(gBusinessUnit.getBusinessUnit());
        if(!isAllRequiredParameterExist(riRecord, gBusinessUnit, riSetup, automationLogs)) {
            return false;
        }

        if("T".equals(gBusinessUnit.getAutoProcessCheckItemTrace()) && !isReceiverTracebilityMeetItemMasterTracebility(riRecord)) {
            return false;
        }

        if(this.isFaiRequired(riRecord, riSetup, getBusinessUnitList(gBusinessUnit))) {
            automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "RECEIPT_QUALIFIES_FOR_FAI"));
            return false;
        }

        ReceiverAutomationStatus automationStatus = null;
        if("T".equals(gBusinessUnit.getAutoProcessRiWarehouse())) {
            automationStatus = automateReceiverWithWareHouse(riRecord, gBusinessUnit, automationLogs, isFromInterface);
            receiverAutomated = automationStatus.isReceiverAutomated();
        }

        if(automationStatus == null || automationStatus.isContinueAutomation()) {
            if(!receiverAutomated && "T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
                receiverAutomated = automateReceiverWithCertifiedSupplierOrPart(riRecord, gBusinessUnit, riSetup, automationLogs, isFromInterface);
            }

            if(!receiverAutomated && "T".equals(gBusinessUnit.getAutoProcessRiSrcClose())) {
                receiverAutomated = automateReceiversByMatchingSourceInspection(riRecord, gBusinessUnit, riSetup, automationLogs, isFromInterface);
            }
            if(!receiverAutomated && "T".equals(gBusinessUnit.getAutoProcessRiSkipClose())) {
                receiverAutomated = automateReceiverForSkipLot(riRecord.getReceiverNum(), gBusinessUnit, riSetup, automationLogs, isFromInterface);
            }
        }

        return receiverAutomated;
    }

    private ReceiverAutomationStatus  automateReceiverWithWareHouse(RiRecord riRecord, GBusinessUnit gBusinessUnit,
                                                   List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface) throws Throwable {
        ReceiverAutomationStatus status = new ReceiverAutomationStatus();
        status.setReceiverAutomated(false);
        status.setContinueAutomation(false);

        List<String> businessUnitList = getBusinessUnitList(gBusinessUnit);
        List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), businessUnitList);
        if(!warehouseList.isEmpty()) {
            GWarehouse gWarehouse = warehouseList.get(0);
            boolean shouldBypassValidationCheck = "T".equals(gWarehouse.getAutoCompleteReceiver());
            if(!"T".equals(gWarehouse.getReqBaanAutomation()) && !shouldBypassValidationCheck) {
                //No further automation
                return status;
            }

            if(!shouldBypassValidationCheck) {
                //automate if receiver is eligible for automation based on BU parameters
                status.setContinueAutomation(true);
                return status;
            }
            //automate all receiver for this warehouse (regardless of BU parameters)
            boolean receiverAutomated = completeAndCloseReceiver(riRecord, null, gBusinessUnit, automationLogs, isFromInterface, shouldBypassValidationCheck);
            status.setReceiverAutomated(receiverAutomated);
            return status;
        } else {
            //If warehouse not found then automate if receiver is eligible for automation based on BU parameters
            status.setContinueAutomation(true);
        }
        return status;
    }

    private boolean automateReceiversByMatchingSourceInspection(RiRecord riRecord, GBusinessUnit gBusinessUnit, RiSetup riSetup,
                                                                List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface) throws Throwable {
        Set<String> automateRiFromSi = new HashSet<>();
        Set<String> processedRi = new HashSet<>();
        if("S".equals(riRecord.getInspOrigin())) {
            Map<String , String > automatedReceivers = new HashMap<>();
            Map<String , String > notAutomatedReceivers = new HashMap<>();
            List<String> buList = getBusinessUnitList(gBusinessUnit);
            automateRiFromSi.add(riRecord.getReceiverNum());
            this.handleAutomationFromSi(gBusinessUnit.getBusinessUnit(), automateRiFromSi, automatedReceivers, notAutomatedReceivers, processedRi, riSetup, buList, gBusinessUnit.getAutoProcessSkipTraceable());
            if(!notAutomatedReceivers.isEmpty()) {
                for(String fails: notAutomatedReceivers.keySet()) {
                    automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, notAutomatedReceivers.get(fails)));
                }
                return false;
            }
            return true;
        }

        if(!"W".equals(riRecord.getInspStatus())) {
            automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "ONE_OR_MORE_RI_AT_STATUS_W_FOR_AUTOMATION"));
            return false;
        }
        boolean receiverAutomated = false;
        List<String> buList = getBusinessUnitList(gBusinessUnit);
        List<RiRecord> matchedSourceInspections = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(), riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty(), "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));

        if(!matchedSourceInspections.isEmpty()) {
            boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
            if(isFaiRequired) {
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "RECEIPT_QUALIFIES_FOR_FAI"));
                return false;
            }
            if (matchedSourceInspections.size() > 0) {
                RiRecord sourceInspection = matchedSourceInspections.get(0);
                riRecord.setSrcsn(sourceInspection.getRisn());
                riRecord.setSrcDateInserted(sourceInspection.getDateCreated());
                //Close RI after all conditions are met for completion
                receiverAutomated = completeAndCloseReceiver(riRecord, sourceInspection, gBusinessUnit, automationLogs, isFromInterface, false);
                if(receiverAutomated) {
                    //Update qty in source inspection which are consumed
                    BigDecimal srcRemainQty = sourceInspection.getSrcRmainQtyAcpt().subtract(riRecord.getLotQty());
                    sourceInspection.setSrcRmainQtyAcpt(srcRemainQty);
                    if(srcRemainQty.compareTo(BigDecimal.ZERO) <= 0) {
                        sourceInspection.setSrcFullyReceived("T");
                    }
                    receivingDAO.saveOrUpdate(sourceInspection);
                }
            }
        }
        return receiverAutomated;
    }

    private boolean automateReceiverForSkipLot(String receiverNum, GBusinessUnit gBusinessUnit, RiSetup riSetup,
                                               List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface) throws Throwable {
        Map<String, String> automatedReceivers = new HashMap<>();
        Map<String, String> notAutomatedReceivers = new HashMap<>();
        String buForRiMaster;
        if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
            buForRiMaster = gBusinessUnit.getParentBu();
        } else {
            buForRiMaster = gBusinessUnit.getBusinessUnit();
        }
        if("T".equals(riSetup.getSkipactive())) {
            RiRecord riRecord = receivingDAO.getRiRecord(gBusinessUnit.getBusinessUnit(), 0, receiverNum);
            RiMaster riMaster = getRiMaster(riRecord, riSetup, buForRiMaster, gBusinessUnit.getActivateSupplierBySiteCode(), "S");
            this.processSkipLotReceiverAutomation(receiverNum, riRecord, riMaster, automatedReceivers, notAutomatedReceivers, gBusinessUnit, buForRiMaster, isFromInterface, riSetup);
        }
        if(!automatedReceivers.isEmpty()) {
            return true;
        }
        for(String failsKey : notAutomatedReceivers.keySet()) {
            automationLogs.add( new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, notAutomatedReceivers.get(failsKey)));
        }
        return false;
    }

    private boolean automateReceiverWithCertifiedSupplierOrPart(RiRecord riRecord, GBusinessUnit gBusinessUnit, RiSetup riSetup,
                                                                List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface) throws Throwable {
        boolean supplierCertified = isSupplierCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
        boolean partNonCertified = !isReceiverPartCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()), "T".equals(gBusinessUnit.getHostOrganizationAslEnabled()), supplierCertified);
        boolean shouldProcessAutomation = false;
        if("T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
            if(supplierCertified || !partNonCertified) {
                if("T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF()) && supplierCertified ) {
                    //Do not automate
                    if(!partNonCertified) {
                        shouldProcessAutomation = true;
                    } else {
                        return false;
                    }
                } else { //if("F".equals(gBusinessUnit.getAutoProcessRiCertNotPnF())){
                    //vaidate RI_PARAMETER
                    //requirement AG-40186-0015.14 - AG-40186-0015.23
                    if("S".equals(riSetup.getUseSupOrPnCert()) && supplierCertified) {
                        shouldProcessAutomation = true;
                    } else if("P".equals(riSetup.getUseSupOrPnCert()) && !partNonCertified) {
                        shouldProcessAutomation = true;
                    } else if("B".equals(riSetup.getUseSupOrPnCert()) && (supplierCertified || !partNonCertified)) {
                        shouldProcessAutomation = true;
                    }
                }
            } else {
                //Do not automate
                return false;
            }
            if("T".equals(gBusinessUnit.getAutoProcessSupplierApproved())) {
                //TODO - per Jim no need to this now. This is very confusing parameter which we did for moog. They are not using it now.
            }
        }
        if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode()) && isNull(riRecord.getSiteCode())) {
            return false;
        }

        if(shouldProcessAutomation) {
            return completeAndCloseReceiver(riRecord, null, gBusinessUnit, automationLogs, isFromInterface, false);
        }
        return false;
    }

    @Transactional
    public boolean completeAndCloseReceiver(RiRecord riRecord, RiRecord sourceInspection, GBusinessUnit gBusinessUnit,
                                            List<Pair<EnumTypes.BACKGROUND_AGENT_LOG_LEVEL, String> > automationLogs, boolean isFromInterface, boolean bypassValidationCheck) throws Throwable {

        RiSetup riSetup = riSetupDAO.getSiConfig(gBusinessUnit.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(riRecord.getBusinessUnit());
        if (gBusinessUnit.getParentBu() != null) {
            buList.add(gBusinessUnit.getParentBu());
        }
        if(!bypassValidationCheck) {
            boolean receiverValidated = validateReceiverForAutomation(riRecord, riSetup, gBusinessUnit);
            if (!receiverValidated) {
                return false;
            }
        }
        Session session = sessionFactory.getCurrentSession();
        List<RiTransact> tlist = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), gBusinessUnit.getBusinessUnit());
        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);
        if (tlist != null && !tlist.isEmpty()) {
            //This should have happened only if traceability is coming from host
            for (RiTransact item : tlist) {
                item.setAction("A");
                item.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
            }
        }
        RITransactListRequestDTO riTransactiListDto = new RITransactListRequestDTO();
        riTransactiListDto.setRisn(riRecord.getRisn());
        riTransactiListDto.setBusinessUnit(riRecord.getBusinessUnit());
        riTransactiListDto.setTransactList(tlist);
        RITransactListResponseDTO res = saveRiTransactList(session, riTransactiListDto, isFromInterface);
        if (StringUtils.isNotEmpty(res.getMessage()) && "T".equals(gBusinessUnit.getAutoProcessSkipTraceable())) {
            //response.setMessage(res.getMessage());
            String message = null;
            if (res.getMessage().contains("TRACE_MISSING_WARN")) {   //No need to display "Do you wish to continue?"
                message = res.getMessage().replaceAll("TRACE_MISSING_WARN", "TRACEABLE_REQUIRED");
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, message));
            } else {
                message = res.getMessage();
                automationLogs.add(new Pair(EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, message));
            }
            return false;
        }

        RiRecord oldRiRecord = riRecord.clone();
        if (sourceInspection != null) {
            autoFillRiCriteriaUsingSi(riRecord, tlist, sourceInspection.getRisn(), riSetup, automationLogs);
        }
        // TWJ-6130 - To fix NonUniqueObjectException with session
        riRecord = receivingDAO.getRiRecord(riRecord.getBusinessUnit(), riRecord.getRisn(), null);
        if (sourceInspection != null) {
            riRecord.setSrcDateInserted(sourceInspection.getSrcDateInserted());
            riRecord.setSrcsn(sourceInspection.getRisn());
        }
        riRecord.setInspStatus("C");  //Closing the receiver;
        riRecord.setQtyAccepted(riRecord.getLotQty());
        riRecord.setQtyDestroyed(BigDecimal.ZERO);
        riRecord.setQtyMrb(BigDecimal.ZERO);
        riRecord.setQtyOpen(BigDecimal.ZERO);
        riRecord.setQtyRejected(BigDecimal.ZERO);
        riRecord.setQtyScrap(BigDecimal.ZERO);
        riRecord.setAutoReceiver("T");
        Date now = dateUtils.getCurrentUTCDate();
        riRecord.setDateCompleted(now);
        riRecord.setDateInsp(now);
        riRecord.setInspBy(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
        if("T".equals(riSetup.getReqApprPriorComplete())) {
            riRecord.setApprovedBy("system");
            riRecord.setRiApproved("T");
            riRecord.setDateApproved(now);
        }
        //set default location Accrept
        if (!isNull(itemMaster)) {
            if (!isNullorEmpty(itemMaster.getDfltLocationAccept())) {
                riRecord.setLocationAccept(itemMaster.getDfltLocationAccept());
            } else {
                if (!isNullorEmpty(riRecord.getWarehouse())) {
                    List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), buList);
                    if (warehouseList != null && warehouseList.size() > 0) {
                        riRecord.setLocationAccept(warehouseList.get(0).getLocationAccept());
                    }
                }
            }
        }
        receivingDAO.saveRiRecord(session, riRecord);
        nonconformanceService.processRIRecordTraceableConfigurationUpdate(riRecord, session);
        this.peformOpearionsToSkipRI(riRecord, riRecord.getBusinessUnit(), oldRiRecord);
        return true;
    }

    //TODO- Remove
//    private void insertIntoGhostTrans(RiRecord riRecord, RiRecord oldRecord) throws Exception {
//        if(riRecord.getInspStatus().equals(oldRecord.getInspStatus()) &&
//                ((oldRecord.getQtyAccepted() == null) ? (riRecord.getQtyAccepted() == null || riRecord.getQtyAccepted().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyAccepted().compareTo(riRecord.getQtyAccepted()) == 0)) &&
//                ((oldRecord.getQtyRejected() == null) ? (riRecord.getQtyRejected() == null  || riRecord.getQtyRejected().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyRejected().compareTo(riRecord.getQtyRejected()) == 0)) &&
//                ((oldRecord.getQtyMrb() == null) ? (riRecord.getQtyMrb() == null || riRecord.getQtyMrb().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyMrb().compareTo(riRecord.getQtyMrb()) == 0)) &&
//                ((oldRecord.getQtyScrap() == null) ? (riRecord.getQtyScrap() == null || riRecord.getQtyScrap().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyScrap().compareTo(riRecord.getQtyScrap()) == 0)) &&
//                ((oldRecord.getQtyDestroyed() == null) ? (riRecord.getQtyDestroyed() == null || riRecord.getQtyDestroyed().compareTo(BigDecimal.ZERO) == 0) : (oldRecord.getQtyDestroyed().compareTo(riRecord.getQtyDestroyed()) == 0) )) {
//            return;
//        }
//        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(riRecord.getBusinessUnit());
//        BigDecimal riRecordQtyAccepted = !isNull(riRecord.getQtyAccepted()) ? riRecord.getQtyAccepted() : BigDecimal.ZERO;
//        BigDecimal riRecordQtyRejected = !isNull(riRecord.getQtyRejected()) ? riRecord.getQtyRejected() : BigDecimal.ZERO;
//        BigDecimal riRecordQtyMrb = !isNull(riRecord.getQtyMrb()) ? riRecord.getQtyMrb() : BigDecimal.ZERO;
//        BigDecimal riRecordQtyScrap = !isNull(riRecord.getQtyScrap()) ? riRecord.getQtyScrap() : BigDecimal.ZERO;
//        BigDecimal riRecordQtyDestroyed = !isNull(riRecord.getQtyDestroyed()) ? riRecord.getQtyDestroyed() : BigDecimal.ZERO;
//
//        //TODO confirm
//        List<SrReceiver> srReceiverList = srReceiverDAO.getSrReceiverListOrderByLotQty(riRecord.getReceiverNum(), riRecord.getBusinessUnit());
//        if ((riRecordQtyAccepted.compareTo(BigDecimal.ZERO) != 0)) {
//            while (riRecordQtyAccepted.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
//                BigDecimal lotQty = srReceiverList.get(0).getLotQty();
//                String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
//                BigDecimal qtyToInsert = riRecordQtyAccepted.min(lotQty);
//                savToGHostTables(qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, gBusinessUnit, hostOrderNumber);
//                riRecordQtyAccepted = riRecordQtyAccepted.subtract(qtyToInsert);
//                lotQty = lotQty.subtract(qtyToInsert);
//                if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
//                    srReceiverList.remove(0);
//                } else {
//                    srReceiverList.get(0).setLotQty(lotQty);
//                }
//            }
//        }
//        if (riRecordQtyRejected.compareTo(BigDecimal.ZERO) != 0) {
//            while (riRecordQtyRejected.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
//                BigDecimal lotQty = srReceiverList.get(0).getLotQty();
//                String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
//                BigDecimal qtyToInsert = riRecordQtyRejected.min(lotQty);
//                savToGHostTables(BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, gBusinessUnit, hostOrderNumber);
//                riRecordQtyRejected = riRecordQtyRejected.subtract(qtyToInsert);
//                lotQty = lotQty.subtract(qtyToInsert);
//                if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
//                    srReceiverList.remove(0);
//                } else {
//                    srReceiverList.get(0).setLotQty(lotQty);
//                }
//            }
//        }
//        if (riRecordQtyMrb.compareTo(BigDecimal.ZERO) != 0) {
//            while (riRecordQtyMrb.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
//                BigDecimal lotQty = srReceiverList.get(0).getLotQty();
//                String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
//                BigDecimal qtyToInsert = riRecordQtyMrb.min(lotQty);
//                savToGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, gBusinessUnit, hostOrderNumber);
//                riRecordQtyMrb = riRecordQtyMrb.subtract(qtyToInsert);
//                lotQty = lotQty.subtract(qtyToInsert);
//                if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
//                    srReceiverList.remove(0);
//                } else {
//                    srReceiverList.get(0).setLotQty(lotQty);
//                }
//            }
//        }
//
//        if (riRecordQtyScrap.compareTo(BigDecimal.ZERO) != 0) {
//            while (riRecordQtyScrap.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
//                BigDecimal lotQty = srReceiverList.get(0).getLotQty();
//                String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
//                BigDecimal qtyToInsert = riRecordQtyScrap.min(lotQty);
//                savToGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, BigDecimal.ZERO, riRecord, gBusinessUnit, hostOrderNumber);
//                riRecordQtyScrap = riRecordQtyScrap.subtract(qtyToInsert);
//                lotQty = lotQty.subtract(qtyToInsert);
//                if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
//                    srReceiverList.remove(0);
//                } else {
//                    srReceiverList.get(0).setLotQty(lotQty);
//                }
//            }
//        }
//        boolean dispositionCode = "Accept".equalsIgnoreCase(gBusinessUnit.getMrpDispositionCode());
//        if (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) != 0) {
//            while (riRecordQtyDestroyed.compareTo(BigDecimal.ZERO) > 0 && !srReceiverList.isEmpty()) {
//                BigDecimal lotQty = srReceiverList.get(0).getLotQty();
//                String hostOrderNumber = srReceiverList.get(0).getHostOrderNumber();
//                BigDecimal qtyToInsert = riRecordQtyDestroyed.min(lotQty);
//                if(dispositionCode) {
//                    savToGHostTables(qtyToInsert, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, riRecord, gBusinessUnit, hostOrderNumber);
//                } else {
//                    savToGHostTables(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, qtyToInsert, riRecord, gBusinessUnit, hostOrderNumber);
//                }
//                riRecordQtyDestroyed = riRecordQtyDestroyed.subtract(qtyToInsert);
//                lotQty = lotQty.subtract(qtyToInsert);
//                if (lotQty.compareTo(BigDecimal.ZERO) == 0) {
//                    srReceiverList.remove(0);
//                } else {
//                    srReceiverList.get(0).setLotQty(lotQty);
//                }
//            }
//        }
//    }

        //TODO - Remove
//    private void savToGHostTables(BigDecimal riRecordQtyAccepted, BigDecimal riRecordQtyRejected, BigDecimal riRecordQtyMrb,
//                                  BigDecimal riRecordQtyScrap, BigDecimal riRecordQtyDestroyed, RiRecord riRecord, GBusinessUnit bu, String hostOrderNumber) throws Exception {
//        List<String> buList = getBusinessUnitList(bu);
//        GHostTrans gHostTrans = new GHostTrans();
//        String[] propertiesToIgnore = new String[] { "hostPoKey", "lineNumber", "useInvtAbbrv", "origLotQty" };
//        copyProperties( riRecord, gHostTrans, propertiesToIgnore );
//        gHostTrans.setHostOrderNumber(hostOrderNumber); //hostOrderNumber can be "multiple"
//        gHostTrans.setTranstat( "R" );
//        gHostTrans.setModuleCode( "RI" );
//        gHostTrans.setQaOrderNumber( riRecord.getReceiverNum() );
//        gHostTrans.setOperationCode( riRecord.getCurrentOperation() );
//        gHostTrans.setLineNumber(riRecord.getLineNumber());
//        gHostTrans.setReceiptLine(null);
//        gHostTrans.setOpControlInspection( "F" );
//        gHostTrans.setOpControlManufacturing( "F" );
//        gHostTrans.setOpControlOsp( "F" );
//        gHostTrans.setQtyAccepted(riRecordQtyAccepted);
//        gHostTrans.setQtyRejected(riRecordQtyRejected);
//        gHostTrans.setQtyMrb(riRecordQtyMrb);
//        gHostTrans.setQtyScrap(riRecordQtyScrap);
//        gHostTrans.setQtyDestroyed(riRecordQtyDestroyed);
//        if(!isNullorEmpty(riRecord.getInspBy())) {
//            gHostTrans.setPersonnelId(userDAO.getPersonnelId(riRecord.getInspBy()));
//        }
//        gHostTrans.setInspId( riRecord.getRisn() );
//        gHostTrans.setDateModified( dateUtils.getCurrentSQLDate() );
//        if ( "C".equals( riRecord.getInspStatus() ) ) {
//            gHostTrans.setDateCompleted( riRecord.getDateCompleted() );
//        } else {
//            gHostTrans.setDateCompleted( null );
//        }
//
//        List<GWarehouse> warehouses = warehouseDAO.getWarehouseList(buList, riRecord.getWarehouse(), null, null,
//                null, null);
//        GWarehouse warehouse = null;
//        if (warehouses.size() == 1) {
//            warehouse = warehouses.get(0);
//            if (warehouse != null) {
//                gHostTrans.setLocationAccept(warehouse.getLocationAccept());
//                gHostTrans.setLocationReject(warehouse.getLocationReject());
//                gHostTrans.setLocationMrb(warehouse.getLocationMrb());
//                gHostTrans.setLocationScrap(warehouse.getLocationScrap());
//                gHostTrans.setLocationDit(warehouse.getLocationDit());
//                gHostTrans.setLocationAcceptBin(warehouse.getLocationAcceptBin());
//                gHostTrans.setLocationRejectBin(warehouse.getLocationRejectBin());
//                gHostTrans.setLocationMrbBin(warehouse.getLocationMrbBin());
//                gHostTrans.setLocationScrapBin(warehouse.getLocationScrapBin());
//                gHostTrans.setLocationDitBin(warehouse.getLocationDitBin());
//            }
//        }
//        inspectionDAO.saveGHostTrans(gHostTrans);
//    }

    private boolean isSupplierCertified(RiRecord riRecord, boolean manageBySite) {
        GVendorSurvey vendorSurvey = gVendorSurveyDAO.getSurveyRecord( riRecord.getBusinessUnit(), riRecord.getSupplier(), manageBySite ? riRecord.getSiteCode() : null);
        return  !isNull(vendorSurvey) && "T".equals(vendorSurvey.getCertificationFlag());
    }

    private boolean isReceiverPartCertified(RiRecord riRecord, boolean manageBySite, boolean useHostOrg, boolean isSupplierCertified) {
        boolean partCertified = true;
        List<SrPnCert> partCertifications = supplierPartCertificationsDAO.getPartCertification(riRecord.getSupplier(),
                riRecord.getSiteCode(), riRecord.getBusinessUnit(), riRecord.getPartNumber(), riRecord.getHostOrganization(), manageBySite, useHostOrg);
        if(partCertifications.isEmpty()) {
            if(isSupplierCertified) {
                partCertified = true;
            } else {
                partCertified = false;
            }
        } else {
            for (SrPnCert srPnCert : partCertifications) {
                if ("F".equals(srPnCert.getCertificationFlag())) {
                    partCertified = false;
                    break;
                }
            }
        }
        return partCertified;
    }

    public boolean isLotSkippable(RiRecord riRecord, GBusinessUnit gBusinessUnit) {
        RiSetup riSetup = riSetupDAO.getSiConfig(gBusinessUnit.getBusinessUnit());
        boolean skippable = false;
        if("T".equals(riSetup.getSkipactive())) {
            String buForRiMaster;
            if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
                buForRiMaster = gBusinessUnit.getParentBu();
            } else {
                buForRiMaster = gBusinessUnit.getBusinessUnit();
            }
            RiMaster riMaster = getRiMaster(riRecord, riSetup, buForRiMaster, gBusinessUnit.getActivateSupplierBySiteCode(), "S");
            if (riRecord != null && "R".equals(riRecord.getInspOrigin()) && riMaster != null && "T".equals(riMaster.getUseAsSkipLot())
                    && riMaster.getQualLotsReq() != null && riMaster.getQualLotsReq() > -1) {
                Long qlotComplete = riMaster.getQualLotsCompl() != null ? riMaster.getQualLotsCompl() : 0;
                Long lotsSkipped = riMaster.getLotsSkipped() != null ? riMaster.getLotsSkipped() : 0;
                Long skipLots = riMaster.getSkipFrequency() != null ? riMaster.getSkipFrequency() : 0;
                if (qlotComplete >= riMaster.getQualLotsReq() && lotsSkipped < skipLots) {
                    skippable = true;
                }
            }
        }
        return skippable;
    }

    @Transactional
    public RiMassReassignResponseDTO massReassign (RiMassReassignRequestDTO req ) throws Exception {
        RiMassReassignResponseDTO response = new RiMassReassignResponseDTO();

        Session session = sessionFactory.getCurrentSession();

        List<RiRecord> recList = new ArrayList<>();
        response.setRiRecordList(recList);

        for (ReceivingInspectionRecordDTO item : req.getRiRecordDtoList()) {
            RiRecord riRecord = receivingDAO.getRiRecordByPk(session, item.getRiRecordPk());
            if (riRecord == null) {
                continue;
            }

            riRecord.setWhoModified(req.getLoginid());
            riRecord.setWhoResp(item.getWhoResp());

            receivingDAO.saveRiRecord(session, riRecord);

            recList.add(riRecord);
        }

        return response;
    }

    public RiPwadminResponseDTO getPwAdmin(RiPwadminRequestDTO req) throws Exception{

        List<RiPwadmin> riPwadmins = receivingDAO.getRiPwadmin(req.getLoginId(), req.getBusinessUnit());
        RiPwadmin riPwadmin = new RiPwadmin();
        riPwadmin = PropertyHelper.consolidateSecurityProperties(riPwadmins, RiPwadmin.class);
        RiPwadminResponseDTO response = new RiPwadminResponseDTO();
        response.setRiPwadmin(riPwadmin);
        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    public List<as9102form1DTO> getAs9102Form1Data(as9102DTO rec, List<String> buList) {
        List<SnUpperLevel> snUpperList = snUpperLevelDAO.getSnUpperLevelByTraceability(null, null, null, null, null,
                null, rec.getBusinessUnit(), rec.getPartNumber(), null, "A", null );
        SnUpperLevel snUpper = null;
        List<as9102form1DTO> list = null;
        if (snUpperList != null && !snUpperList.isEmpty()) {
            if (snUpperList.size() == 1) {
                snUpper = snUpperList.get(0);
            } else {
                List<SnUpperLevel> shortList = new ArrayList<>();
                shortList.addAll(snUpperList);
                List<SnUpperLevel> resList = null;
                if (StringUtils.isNotEmpty(rec.getSerialNum())) {
                    resList = shortList.stream().filter( item -> rec.getSerialNum().equals(item.getUlSerialNumber()) ).collect(Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getPartRevision())) {
                    resList = shortList.stream().filter( item -> rec.getPartRevision().equals(item.getUlPartRev()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getWorkOrder())) {
                    resList = shortList.stream().filter( item -> rec.getWorkOrder().equals(item.getWorkOrder()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getDrawingNumber())) {
                    resList = shortList.stream().filter( item -> rec.getDrawingNumber().equals(item.getDrawingNumber()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                resList = null;
                if (snUpper == null && StringUtils.isNotEmpty(rec.getDrawingRev())) {
                    resList = shortList.stream().filter( item -> rec.getDrawingRev().equals(item.getDrawingRev()) ).collect(
                            Collectors.toList());
                    if (resList != null && !resList.isEmpty()) {
                        shortList.clear();
                        shortList.addAll(resList);
                    }
                }
                if (shortList.size() == 1) {
                    snUpper = shortList.get(0);
                }
                if (snUpper == null) {
                    snUpper = shortList.get(0);
                }
            }

            list = itemDAO.getSnLowerLevelAs9102(snUpper.getBusinessUnit(), snUpper.getUlsn(), snUpper.getUlRev(), buList);
            list.stream().forEach( item -> item.setSn(rec.getSn()));
        }

        if (list == null) {
            list = new ArrayList<>();
        }
        return list;
    }

    private JasperPrint fillAs9102Report(String compiledReportFilePath, boolean printAttach, as9102DTO rec, AttachmentManager attachMgr, List<String> buList, String orgiginationBusinessUnit) throws Exception {

        long risn = Long.valueOf(rec.getSn());
        RiRecord riRecord = receivingDAO.getRiRecord( orgiginationBusinessUnit != null ? orgiginationBusinessUnit : rec.getBusinessUnit(), risn, null);
        if (printAttach) {
            if (riRecord.getAttachmentGrp() > 0) {
                AttachmentRequestDTO attachReq = new AttachmentRequestDTO("RI", "A", riRecord.getAttachmentGrp(),
                        riRecord.getBusinessUnit());
                reportService.getAttachmentList(attachMgr, attachReq, true);
            }
            if ( riRecord.getPurchAttachmentGrp() > 0) {
                AttachmentRequestDTO attachReq = new AttachmentRequestDTO("RI", "A", riRecord.getPurchAttachmentGrp(),
                        riRecord.getBusinessUnit());
                reportService.getAttachmentList(attachMgr, attachReq, true);
            }
        }

        Map parameters = new HashMap();
        parameters.put("partNumber", rec.getPartNumber());
        parameters.put("partDesc", rec.getPartDesc());
        parameters.put("serialNum", rec.getSerialNum());
        parameters.put("sn", rec.getSn());
        parameters.put("partRevision", rec.getPartRevision());
        parameters.put("drawingNumber", rec.getDrawingNumber());
        parameters.put("drawingRev", rec.getDrawingRev());
        parameters.put("additionalChanges", rec.getAdditionalChanges());
        parameters.put("organizationName", rec.getOrganizationName());
        parameters.put("vNumber", rec.getvNumber());
        parameters.put("poNumber", rec.getPoNumber());
        parameters.put("mfgProcessRef", rec.getMfgProcessRef());
        parameters.put("detailFAI", rec.getDetailFAI());
        parameters.put("assemblyFAI", rec.getAssemblyFAI());
        parameters.put("fullFAI", rec.getFullFAI());
        parameters.put("partialFAI", rec.getPartialFAI());
        parameters.put("reason", rec.getReason());
        parameters.put("completeFAI", rec.getCompleteFAI());
        parameters.put("incompleteFAI", rec.getIncompleteFAI());
        parameters.put("completedBy", rec.getCompletedBy());
        parameters.put("completedByName", rec.getCompletedByName());
        parameters.put("completedByDate", rec.getCompletedByDate());
        parameters.put("reviewedBy", rec.getReviewedBy());
        parameters.put("reviewedByName", rec.getReviewedByName());
        parameters.put("reviewedByDate", rec.getReviewedByDate());
        String faiScopeText = reportService.getTextForReport(rec.getFaiScopeMtsn(), riRecord.getBusinessUnit(), true,  "RI", "A");
        parameters.put("f1Comments", removeTrailingBrTagsFromText(faiScopeText));

        List<as9102form1DTO> form1List = getAs9102Form1Data(rec, buList);
        JRBeanCollectionDataSource form1Source = new JRBeanCollectionDataSource(form1List);
        parameters.put("form1Source", form1Source);

        List<RiResult> riResultList = receivingDAO.getRiResultList ( rec.getBusinessUnit(), risn );
        List<as9102form2DTO> form2List = new ArrayList<>();
        List<as9102form3DTO> form3List = new ArrayList<>();

        String memoText = "";
        if (riRecord.getLotResultMtsn() != null && riRecord.getLotResultMtsn() > 0) {
            MemoRequestDTO memoReq = new MemoRequestDTO("RI", null, riRecord.getLotResultMtsn(), riRecord.getBusinessUnit());
            MemoResponseDTO memoDTO = memoService.getMemoText(memoReq, riRecord.getBusinessUnit());
            memoText = memoDTO.getMemoHtml();
        }
        parameters.put("f2Comments", memoText);

        // for items 11 and 12 in form2
        String functionalTest = null;
        String acceptanceReport = null;

        List<RiResultToolUsage> toolList = receivingDAO.getRiResultToolUsageList(risn, riRecord.getBusinessUnit());

        for (RiResult res : riResultList) {
            as9102form2DTO dto = new as9102form2DTO();
            as9102form3DTO dto3 = new as9102form3DTO();

            if (printAttach) {
                if (res.getInstAttachmentGrp() > 0) {
                    AttachmentRequestDTO attachReq = new AttachmentRequestDTO("RI", "A", res.getInstAttachmentGrp(),
                            riRecord.getBusinessUnit());
                    reportService.getAttachmentList(attachMgr, attachReq, true);
                }
                if (res.getResultAttachmentGrp() > 0) {
                    AttachmentRequestDTO attachReq = new AttachmentRequestDTO("RI", "A", res.getResultAttachmentGrp(),
                            riRecord.getBusinessUnit());
                    reportService.getAttachmentList(attachMgr, attachReq, true);
                }
            }

            String ncnumber = "";
            if (res.getChildNcsn() != null && res.getChildNcsn() > 0) {
                Nonconform nc = nonconformanceDAO.getNonconformance(res.getChildNcsn(), res.getBusinessUnit());
                if (nc != null) {
                    ncnumber = nc.getNcnumber();
                }
            }
            dto3.setNcnumber(ncnumber);

            if ( "X".equals(res.getCritType()) ) {
                dto.setProcessName(res.getBlankCritDesc());
            } else  if (res.getCritSn() != null && res.getCritSn() > 0) {
                // regular criteria
                RiCriteria crit = receivingDAO.getRiCriteria(res.getCritSn(), res.getCritRev(), res.getOriginatingBusinessUnit());
                if (crit != null) {
                    dto.setProcessName(crit.getCritDesc());
                    dto3.setCharNo(crit.getCritCode());
                    dto3.setRefLocation(crit.getReferenceLocation());
                    dto3.setDesignator(crit.getClassification());
                    dto3.setRequirement(crit.getCritDesc());
                    dto3.setResults(res.getFaiResultTrace());
                    String toolNum = toolList.stream()
                            .filter(item -> crit.getCritCode().equals(item.getCritCode()) && crit.getCritSn() == item.getCritSn())
                            .map(obj -> obj.getToolNum())
                            .findFirst().orElse("");
                    dto3.setTooling(toolNum);
                }
//                if ("F".equals(crit.getAccountability()) && functionalTest == null) {
//                    List<RiNumResult> numList = receivingDAO.getRiNumResultByCrit ( risn, res.getBusinessUnit(), res.getCritCode(), res.getCritSn(), res.getCritType() );
//                    int idx = 0;
//                    while (functionalTest == null && idx < numList.size()) {
//                        RiNumResult num = numList.get(idx);
//                        if (StringUtils.isNotBlank(num.getDataCollection())) {
//                            functionalTest = num.getDataCollection().trim();
//                        }
//                    }
//                }
//                if ("A".equals(crit.getAccountability()) && acceptanceReport == null) {
//                    List<RiNumResult> numList = receivingDAO.getRiNumResultByCrit ( risn, res.getBusinessUnit(), res.getCritCode(), res.getCritSn(), res.getCritType() );
//                    int idx = 0;
//                    while (acceptanceReport == null && idx < numList.size()) {
//                        RiNumResult num = numList.get(idx);
//                        if (StringUtils.isNotBlank(num.getDataCollection())) {
//                            acceptanceReport = num.getDataCollection().trim();
//                        }
//                    }
//                }
            } else {
                // common criteria
                RiCommCrit crit = receivingDAO.getRiCommCriteriaRecord(res.getCritCode(), res.getOriginatingBusinessUnit());
                if (crit != null) {
                    dto.setProcessName(crit.getCritDesc());
                    dto3.setCharNo(crit.getCritCode());
                    dto3.setRefLocation(crit.getReferenceLocation());
                    dto3.setDesignator(crit.getClassification());
                    dto3.setRequirement(crit.getCritDesc());
                    dto3.setResults(res.getFaiResultTrace());
                    String toolNum = toolList.stream()
                            .filter(item -> crit.getCritCode().equals(item.getCritCode()) && crit.getCritSn() == item.getCritSn())
                            .map(obj -> obj.getToolNum())
                            .findFirst().orElse("");
                    dto3.setTooling(toolNum);
                }

//                if ("F".equals(crit.getAccountability()) && functionalTest == null) {
//                    List<RiNumResult> numList = receivingDAO.getRiNumResultByCrit ( risn, res.getBusinessUnit(), res.getCritCode(), 0, 0 );
//                    int idx = 0;
//                    while (functionalTest == null && idx < numList.size()) {
//                        RiNumResult num = numList.get(idx);
//                        if (StringUtils.isNotBlank(num.getDataCollection())) {
//                            functionalTest = num.getDataCollection().trim();
//                        }
//                    }
//                }
//                if ("A".equals(crit.getAccountability()) && acceptanceReport == null) {
//                    List<RiNumResult> numList = receivingDAO.getRiNumResultByCrit ( risn, res.getBusinessUnit(), res.getCritCode(), res.getCritSn(), res.getCritType() );
//                    int idx = 0;
//                    while (acceptanceReport == null && idx < numList.size()) {
//                        RiNumResult num = numList.get(idx);
//                        if (StringUtils.isNotBlank(num.getDataCollection())) {
//                            acceptanceReport = num.getDataCollection().trim();
//                        }
//                    }
//                }
            }

            dto.setProcessSpec("");
            dto.setProcessCategory("");
            dto.setSpecialProcess("");
            dto.setCustomerApproval("");
//            dto.setProcessSpec(res.getProcessSpec());
//            dto.setProcessCategory(res.getProcessCategory());
//            dto.setSpecialProcess(res.getSpecialProcess());
//            dto.setCustomerApproval(res.getCustomerApproval());
            dto.setCertificate(res.getFaiResultTrace());

            form2List.add(dto);
            form3List.add(dto3);
        }
        parameters.put("functionalTestNum", functionalTest == null ? "" : functionalTest);
        parameters.put("acceptReportNum", acceptanceReport == null ? "" : acceptanceReport);

        JRBeanCollectionDataSource form2Source = new JRBeanCollectionDataSource(form2List);
        parameters.put("form2Source", form2Source);

        JRBeanCollectionDataSource form3Source = new JRBeanCollectionDataSource(form3List);
        parameters.put("form3Source", form3Source);

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        return jasperPrint;
    }

    public ReportResponseDTO getFaiReport(RiFaiReportRequestDTO req) throws Exception {
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );

        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "as9102RevC" + File.separator + "as9102RevC.jasper";

        List<as9102DTO> recList =  receivingDAO.getAs9102InitialData(req, buList);
        if (recList.isEmpty()) {
            throw new IllegalStateException("AS9102_NOT_FOUND_FOR_SEARCH");
        }

        GSetup gSetup = gSetupDAO.getGSetup("WEB");

        String tempName = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                "as9102RevC";
        //File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String strDate = getCurrentLocalDateTimeStamp();
        String zipFileName = "as9102RevCreport";
        String zipName = zipFileName + "_" + strDate;

        List<Triple<String, ReportResponseDTO, AttachmentManager>> reports = new ArrayList<>();

        for (as9102DTO rec : recList) {
            rec.setOrganizationName(gSetup.getOrganizationName());
            String orgiginationBusinessUnit = rec.getOriginatingBusinessUnit();
            AttachmentManager attachMgr = new AttachmentManager();
            JasperPrint jasperPrint = this.fillAs9102Report(compiledReportFilePath, req.isPrintAttach(), rec, attachMgr, buList, orgiginationBusinessUnit);
            ReportResponseDTO responsePdf = new ReportResponseDTO();
            reportService.exportToPdfCustomFont(jasperPrint, responsePdf,
                    rec.getName() + "_" + "As9102Report.pdf", "Source Han Sans");

            reports.add(Triple.of(rec.getName(), responsePdf, attachMgr));
        }

        ReportResponseDTO response = reportService.triplesToReportResponse(tempName, zipName, reports);

        return response;
    }

    public RiRecordResponseDTO getRiRecord(RiRecordRequestDTO request) {
        RiRecordResponseDTO response = new RiRecordResponseDTO();
        List<String> buList = List.of(request.getBusinessUnit());
        if (request.isUseAllMbuCbu()) {
            buList = businessUnitService.getRelatedBusinessUnits(request.getBusinessUnit());
        }
        List<RiRecord> riRecordList = receivingDAO.getRiRecords(buList, request.getReceiverNumber(), request.getPartNumber());
        if (riRecordList.isEmpty()) {
            response.setRiRecord(null);
        } else {
            response.setRiRecord(riRecordList.get(0));
        }
        return response;
    }

    public ReportResponseDTO getRiLotCertificationLetterReport(RiRecordRequestDTO request) throws Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "riLotCertificationLetterReport" + File.separator + "RiLotCertificationLetter.jasper";
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
        ReportResponseDTO responsePdf = fillRiLotCertificationLetterReport(compiledReportFilePath, request, attachmentList);
        if (attachmentList.size() > 0) {
            ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
            reportToWrite.setReportResponse(responsePdf);
            reportToWrite.setAttachmentList(attachmentList);
            reportToWriteList.add(reportToWrite);
            response = reportService.generateZipReport(reportToWriteList, "RiLotCertificationLetterReport", request.getBusinessUnit());
        } else {
            response = responsePdf;
        }
        return response;
    }

    public ReportResponseDTO fillRiLotCertificationLetterReport(String compiledReportFilePath, RiRecordRequestDTO request, List <AttachmentRequestDTO> attachmentList) throws Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        RiLotCertificationLetterReportResponseDTO riLotCertificationLetter = new RiLotCertificationLetterReportResponseDTO();
        RiRecord riRecord = riRecordDAO.getRiRecordByReceiver(request.getReceiverNumber(), request.getBusinessUnit(), "A");
        RiSetup riSetup = riSetupDAO.getSiConfig(riRecord.getBusinessUnit());
        if (riRecord != null) {
            fillIdentificationSectionOfLotCertiLetterReport(riLotCertificationLetter, riRecord, riSetup);
            fillCriteriaSectionOfLotCertiLetterReport(riLotCertificationLetter, riRecord, riSetup);
            fillLotResultSectionOfLotCertiLetterReport(riLotCertificationLetter, riRecord, attachmentList);
            fillAssociatedNcSectionOfLotCertiLetterReport(riLotCertificationLetter, riRecord);
            fillRiTransactionSectionOfLotCertiLetterReport(riLotCertificationLetter, riRecord);
        }
        timeZoneConvertService.convertTimeZoneForRiLotCertification(riLotCertificationLetter);
        List<RiLotCertificationLetterReportResponseDTO> riLotCertificationLetterList = new ArrayList<>();
        riLotCertificationLetterList.add(riLotCertificationLetter);

        JRBeanCollectionDataSource lotCertificationLetterReportDataSource = new JRBeanCollectionDataSource(riLotCertificationLetterList, false);
        Map<String, Object> parameters = new HashMap<>();
        byte companyLogoByteArray[] = userInfo.getReportHeaderImage();
        if (companyLogoByteArray != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(companyLogoByteArray);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
            parameters.put("showGraphicHeader", true);
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, lotCertificationLetterReportDataSource);
        System.out.println("RI Lot Certi Letter Report filling time : " + (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "RI Lot Certification Letter Report.pdf");

        return response;
    }

    private void fillIdentificationSectionOfLotCertiLetterReport(RiLotCertificationLetterReportResponseDTO riLotCertificationLetter,
                                                                 RiRecord riRecord, RiSetup riSetup) {
        riLotCertificationLetter.setReceiverNum(riRecord.getReceiverNum());
        riLotCertificationLetter.setPartNumber(riRecord.getPartNumber());
        riLotCertificationLetter.setSupplier(riRecord.getSupplier());
        riLotCertificationLetter.setLineNumber(riRecord.getLineNumber());
        riLotCertificationLetter.setLotQty(riRecord.getLotQty());
        riLotCertificationLetter.setSiteCode(riRecord.getSiteCode());
        riLotCertificationLetter.setPoNumber(riRecord.getPoNumber());
        riLotCertificationLetter.setReceiptLine(riRecord.getReceiptLine());
        riLotCertificationLetter.setDateInsp(riRecord.getDateInsp());
        riLotCertificationLetter.setInspBy(riRecord.getInspBy());
        if (!isNullorEmpty(riRecord.getPartNumber())) {
            GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), riRecord.getBusinessUnit());
            if( itemMaster != null) {
                riLotCertificationLetter.setPartDesc(itemMaster.getPartDesc());
            }
        }
        if (!isNullorEmpty(riRecord.getSupplier())) {
            GVendor vendor = gVendorDAO.getGVendor(riRecord.getSupplier(), riRecord.getBusinessUnit());
            if (vendor != null) {
                riLotCertificationLetter.setVname(vendor.getVName());
            }
        }
        if (riSetup != null && "T".equals(riSetup.getUseDefIfnoCrit())) {
            riLotCertificationLetter.setShowDefaultCritLabel(true);
        }
    }

    private void fillCriteriaSectionOfLotCertiLetterReport(RiLotCertificationLetterReportResponseDTO riLotCertificationLetter,
                                                           RiRecord riRecord, RiSetup riSetup) {
        List <RiCriteriaForLotCertiReportDTO> riCriteriaListForReport = new ArrayList<>();
        List<String> buList = new ArrayList<>();
        buList.add(riRecord.getBusinessUnit());
        List<RICriteriaRecordDTO> riCriteriaList = receivingDAO.getRiCriteriaRecords(buList, riRecord.getRisn(),
                "T".equals(riSetup.getReqCritApproval()), riRecord.getInspOrigin());
        for (RICriteriaRecordDTO criteria : riCriteriaList) {
            RiCriteriaForLotCertiReportDTO criteriaReport = new RiCriteriaForLotCertiReportDTO();
            copyProperties(criteria, criteriaReport);
            riCriteriaListForReport.add(criteriaReport);
        }
        populateAndSetMinMaxAvgMeasure(riCriteriaListForReport);
        riLotCertificationLetter.setRiCriteriaList(riCriteriaListForReport);
    }

    private void fillLotResultSectionOfLotCertiLetterReport(RiLotCertificationLetterReportResponseDTO riLotCertificationLetter,
                                                            RiRecord riRecord, List<AttachmentRequestDTO> attachmentList) {
        riLotCertificationLetter.setQtyOpen(riRecord.getQtyOpen());
        riLotCertificationLetter.setQtyAccepted(riRecord.getQtyAccepted());
        riLotCertificationLetter.setQtyRejected(riRecord.getQtyRejected());
        riLotCertificationLetter.setQtyMrb(riRecord.getQtyMrb());
        riLotCertificationLetter.setQtyScrap(riRecord.getQtyScrap());
        riLotCertificationLetter.setQtyStocked(riRecord.getQtyStocked());
        riLotCertificationLetter.setDateCompleted(riRecord.getDateCompleted());
        riLotCertificationLetter.setCountry(riRecord.getCountry());
        riLotCertificationLetter.setShelfLifeExpire(riRecord.getShelfLifeExpire());
        if (riRecord.getLotResultMtsn() != null && riRecord.getLotResultMtsn() > 0) {
            String inspectorMemo = getRiInspectorRemarksMemo(riRecord.getLotResultMtsn(), riRecord.getBusinessUnit());
            List<MemoTextForReportDTO> inspectorRemarksForReport = utilService.getMemoTextForReportDTO(inspectorMemo);
            riLotCertificationLetter.setInspectorRemarks(inspectorRemarksForReport);
        }
        if(riRecord.getAttachmentGrp() > 0) {
            AttachmentRequestDTO atReq = new AttachmentRequestDTO();
            atReq.setAttachmentGrp(riRecord.getAttachmentGrp());
            atReq.setModuleType("RI");
            attachmentList.add(atReq);
        }
    }

    private String getRiInspectorRemarksMemo(long mtsn, String businessUnit) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType("RI");
        memoReq.setrStatus("A");
        memoReq.setMtsn(mtsn);
        memoReq.setBusinessUnit(businessUnit);
        MemoResponseDTO memo = memoService.getMemoText(memoReq, businessUnit);
        return memo.getMemoHtml();
    }

    private void fillAssociatedNcSectionOfLotCertiLetterReport(RiLotCertificationLetterReportResponseDTO riLotCertificationLetter, RiRecord riRecord) {
        List <LinkedNcForLotCertLetterReportDTO> linkedNcList = new ArrayList<>();
        List<Nonconform> nonconformList = nonconformanceDAO.getLinkedNcRecordList(riRecord.getBusinessUnit(), "RI", riRecord.getRisn());
        for (Nonconform ncRecord : nonconformList) {
            LinkedNcForLotCertLetterReportDTO linkedNc = new LinkedNcForLotCertLetterReportDTO();
            copyProperties(ncRecord, linkedNc);
            linkedNcList.add(linkedNc);
        }
        riLotCertificationLetter.setRiAssociatedNcList(linkedNcList);
    }

    private void fillRiTransactionSectionOfLotCertiLetterReport(RiLotCertificationLetterReportResponseDTO riLotCertificationLetter, RiRecord riRecord) {
        List<String> buList = new ArrayList<>();
        buList.add(riRecord.getBusinessUnit());
        List<RiTransactDTO> riTransactList = receivingDAO.getRiTransactList(riRecord.getReceiverNum(), riRecord.getLotNumber(), buList);
        riLotCertificationLetter.setRiTransactionList(riTransactList);
        if (riTransactList != null && !riTransactList.isEmpty()) {
            riLotCertificationLetter.setHighestSn(riTransactList.get(riTransactList.size() - 1).getBeginningSn());
            riLotCertificationLetter.setLowestSn(riTransactList.get(0).getBeginningSn());
        }
    }

    private void populateAndSetMinMaxAvgMeasure(List<RiCriteriaForLotCertiReportDTO> riCriteriaListForReport) {
        for (RiCriteriaForLotCertiReportDTO criteriaForReport : riCriteriaListForReport) {
            List<RiCriteriaForLotCertiReportDTO> matchedCriteriaList = riCriteriaListForReport.stream()
                    .filter(item -> item.getCritCode().equals(criteriaForReport.getCritCode())
                            && item.getCritSn().equals(criteriaForReport.getCritSn())
                            && item.getMeasure() != null)
                    .collect(Collectors.toList());

            BigDecimal minMeasure = matchedCriteriaList.stream()
                    .map(RiCriteriaForLotCertiReportDTO::getMeasure)
                    .min(Comparator.naturalOrder())
                    .orElse(BigDecimal.ZERO);

            BigDecimal maxMeasure = matchedCriteriaList.stream()
                    .map(RiCriteriaForLotCertiReportDTO::getMeasure)
                    .max(Comparator.naturalOrder())
                    .orElse(BigDecimal.ZERO);

            BigDecimal totalMeasure = matchedCriteriaList.stream()
                    .map(RiCriteriaForLotCertiReportDTO::getMeasure)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            BigDecimal avgMeasure = BigDecimal.ZERO;
            if (!matchedCriteriaList.isEmpty()) {
                avgMeasure = totalMeasure.divide(BigDecimal.valueOf(matchedCriteriaList.size()), 2, RoundingMode.HALF_UP);
            }

            criteriaForReport.setMinMeasure(minMeasure);
            criteriaForReport.setMaxMeasure(maxMeasure);
            criteriaForReport.setAvgMeasure(avgMeasure);
        }
    }

    public List<CustomElementDTO> getReceiverCustomElements(String businessUnit) throws Exception {
        RiSetup riSetup = riSetupDAO.getSiConfig(businessUnit);
        CustomElementGetRequestDTO request = new CustomElementGetRequestDTO();
        request.setModuleFk(1);
        request.setModuleRev(riSetup.getRisetupSn());
        request.setModuleSn(riSetup.getRisetupSn());
        request.setBusinessUnit(riSetup.getBusinessUnit());
        request.setModuleName("RI");
        request.setScreenName("receivingInspectionIdentification");
        CustomElementGetResponseDTO response = customDataCaptureService.getElementsByCustomRecord(request);
        return response.getElements();
    }

    public void saveOrUpdateRiCustomData(List<NcCustomElementDataDTO> customElementsDataToSave, RiRecord riRecord, String screenName, String loginId) throws Exception{
        RiCustomDataSaveRequestDTO riCustomDataSaveRequest = new RiCustomDataSaveRequestDTO();
        riCustomDataSaveRequest.setBusinessUnit(riRecord.getBusinessUnit());
        riCustomDataSaveRequest.setRisn(riRecord.getRisn());
        riCustomDataSaveRequest.setLoginId(loginId);
        riCustomDataSaveRequest.setScreenName(screenName);
        riCustomDataSaveRequest.setCustomElementsData(customElementsDataToSave);
        customDataCaptureService.saveRiCustomData(riCustomDataSaveRequest);
    }

    public GStandardDeviation getStandardDeviation(String inspectLevel, String businessUnit, BigDecimal lotQty) {
        GStandardDeviation response = new GStandardDeviation();
        String letter = this.getSampleLetter(null, businessUnit, inspectLevel, lotQty);
        if (letter != null) {
            response = inspectionDAO.getStandardDeviation(letter, inspectLevel, businessUnit);
}
        return response;
    }

    public SaveRiCommentResponseDTO saveRiComment(SaveRiCommentRequestDTO request) throws Exception {
        SaveRiCommentResponseDTO response = new SaveRiCommentResponseDTO();
        RiRecord oldRiRecord = receivingDAO.getRiRecord(request.getBusinessUnit(), request.getRisn(), null);
        RiRecord newRecord = new RiRecord();
        copyProperties(oldRiRecord, newRecord);
        newRecord.setAuditCommentsMtsn(memoService.saveMemoHtml("RI", request.getBusinessUnit(), request.getAuditCommentsText(), request.getAuditCommentsMtsn()));
        receivingDAO.saveRiRecord(newRecord);
        response.setAuditCommentsMtsn(newRecord.getAuditCommentsMtsn());
        return response;
    }

    public boolean shouldSaveGHostTransFromRIRecord(RiRecord riRecord, GBusinessUnit bu) {
        if ((MRP_TYPE.ORACLE.getValue().equals(riRecord.getHostMrpType()) || MRP_TYPE.TIPQA.getValue().equals(riRecord.getHostMrpType())
                || MRP_TYPE.SAP.getValue().equals(riRecord.getHostMrpType()))
                && !"C".equals(riRecord.getInspStatus()) && "T".equals(bu.getSendOnlyCompletedReceiver())) {
            return false;
        } else {
            return true;
        }
    }

    private boolean isEligibleForValidation(RiRecord rec, String appliesToSiField) {
        boolean response;
        if ("S".equals(rec.getInspOrigin())) {
            response = "T".equals(appliesToSiField);
        } else {
            response = !"O".equals(rec.getIitype());
        }
        return response;
    }

    private void createSpcCriteriaViaCopyWiz(RiCriteria riCritRecord) {
        SpcCriteria spcCriteria = spcDAO.getCriteria(riCritRecord.getBusinessUnit(), riCritRecord.getSpcCritSn());
        if (spcCriteria != null) {
            spcCriteria.setSpcCriteriaPk(0);
            spcCriteria.setCritSn(0);
            spcCriteria.setCritRev(1);
            riCritRecord.setSpcCritSn(spcService.createRiSpcCriteria(spcCriteria, true));
        }
    }

    @Transactional
    public List<RiSetupResponseDTO> getRiSetupResponseDTOList(List<String> businessUnitList) {
        List<RiSetupResponseDTO> response = new ArrayList<>();
        List<RiSetup> setupList = receivingDAO.getLatestRiSetupList(businessUnitList);

        if(setupList != null && !setupList.isEmpty()) {
            for (RiSetup riSetup : setupList) {
                RiSetupResponseDTO riSetupResponseDTO = new RiSetupResponseDTO();
                riSetupResponseDTO.setRiSetup(riSetup);
                response.add(riSetupResponseDTO);
            }
        }
        return response;
    }

    private void insertRecordOnDmWhere(RiRecord riRecord, String critCode, long currAttGrp, String attachBarName) throws SQLException {

        DmWhereUsedRequestDTO dmWhereUsedRequestDTO = new DmWhereUsedRequestDTO();
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO();
        dmWhereUsedDTO.setModuleType("RI");
        dmWhereUsedDTO.setBusinessUnit(riRecord.getBusinessUnit());
        dmWhereUsedDTO.setAttachmentGrp(currAttGrp);
        dmWhereUsedDTO.setPrevAttachGrp(0L);
        dmWhereUsedDTO.setAttachBarName(attachBarName);
        dmWhereUsedDTO.setSeqSuppNum(String.valueOf(riRecord.getRisn()));
        dmWhereUsedDTO.setPartAssetNum(riRecord.getPartNumber());
        dmWhereUsedDTO.setCritTaskSerial(critCode);
        dmWhereUsedDTOList.add(dmWhereUsedDTO);
        dmWhereUsedRequestDTO.setDmWhereUsedDTOList(dmWhereUsedDTOList);
        dmDocumentService.updateDmWhereUsedList(dmWhereUsedRequestDTO);
    }

    private void getMemoTextOfCriteria(RICriteriaRecordDTO criteriaRecord, Session session) {
        if (criteriaRecord.getResultMtsn() != null && criteriaRecord.getResultMtsn() > 0L) {
            criteriaRecord.setResultText(getLocalMemoText(criteriaRecord.getBusinessUnit(), criteriaRecord.getResultMtsn(), session));
        }
    }

    private String getLocalMemoText(String businessUnit, Long notesMtsn, Session session) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setBusinessUnit(businessUnit);
        memoReq.setModuleType("RI");
        memoReq.setrStatus("A");
        memoReq.setMtsn(notesMtsn);
        MemoResponseDTO memoText = memoService.getMemoText(memoReq, businessUnit, false, session);
        return memoText.getText();
    }

    public BaseDTO evaluateFAIRecordReviewedBy (RiFaiReportRequestDTO req) throws Exception {
        BaseDTO response = new BaseDTO();
        response.setMessage("");
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);

        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        List<as9102DTO> recList =  receivingDAO.getAs9102InitialData(req, buList);
        if (recList.isEmpty()) {
            response.setMessage("AS9102_NOT_FOUND_FOR_SEARCH");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        for (as9102DTO rec : recList) {
            if (isNullorEmpty(rec.getReviewedBy())) {
                response.setMessage("FAI_NOT_REVIEWED_WARNING");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                break;
            }
        }
        return response;
    }

/*    public RICriteriaListResponseDTO getRiCriteriaListDummy(RICriteriaRequestDTO req, boolean isFromInterface) throws Throwable {
//        RICriteriaListResponseDTO response = new RICriteriaListResponseDTO();
//
//        Session session = sessionFactory.getCurrentSession();
//
//        String businessUnit = req.getBusinessUnit();
//        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);
//
//        List<String> buList = new ArrayList<>();
//        buList.add(businessUnit);
//        if(gBusinessUnit.getParentBu() != null) {
//            buList.add(gBusinessUnit.getParentBu());
//        }
//
//        // get riSetup
//        RiSetup riSetup = riSetupDAO.getSiConfig(session, businessUnit);
//
//        RiRecord riRecord = receivingDAO.getRiRecord(session, businessUnit, req.getRisn(), null);
//
//        GItemMaster itemMaster = itemDAO.getItemMaster(riRecord.getPartNumber(), buList, session);
//
//        Date now = utilDAO.getCurrentUTCDate();
//
//        boolean doSave = false;
//        if(req.isPreview()) {
//         //   doSave = req.isInitialize();
//
//           // if(req.isPreview()) {
//                RiRecord newRiRecord = new RiRecord();
//                copyProperties(riRecord, newRiRecord);
//                riRecord = newRiRecord;
//
//                if (StringUtils.isNotEmpty(req.getReceiverNum()) && !StringUtils.equals(riRecord.getReceiverNum(), req.getReceiverNum())) {
//                    riRecord.setReceiverNum(req.getReceiverNum());
//                }
//                if (StringUtils.isNotEmpty(req.getPartNumber()) && !StringUtils.equals(riRecord.getPartNumber(), req.getPartNumber())) {
//                    riRecord.setPartNumber(req.getPartNumber());
//                }
//                if (StringUtils.isNotEmpty(req.getCommRefNum()) && !StringUtils.equals(riRecord.getCommRefNum(), req.getCommRefNum())) {
//                    riRecord.setCommRefNum(req.getCommRefNum());
//                }
//                if (StringUtils.isNotEmpty(req.getPartGroup()) && !StringUtils.equals(riRecord.getPartGroup(), req.getPartGroup())) {
//                    riRecord.setPartGroup(req.getPartGroup());
//                }
//                if (StringUtils.isNotEmpty(req.getPoNumber()) && !StringUtils.equals(riRecord.getPoNumber(), req.getPoNumber())) {
//                    riRecord.setPoNumber(req.getPoNumber());
//                }
//                if (StringUtils.isNotEmpty(req.getLineNumber()) && !StringUtils.equals(!isNull(riRecord.getLineNumber()) ? riRecord.getLineNumber().toString() : "", req.getLineNumber())) {
//                    try {
//                        riRecord.setLineNumber(Long.valueOf(req.getLineNumber()));
//                    } catch (Exception e) {
//                    }
//                }
//                if (StringUtils.isNotEmpty(req.getPartFamily()) && !StringUtils.equals(riRecord.getPartFamily(), req.getPartFamily())) {
//                    riRecord.setPartFamily(req.getPartFamily());
//                }
//                if (StringUtils.isNotEmpty(req.getLotQty()) && !StringUtils.equals(!isNull(riRecord.getLotQty()) ? riRecord.getLotQty().toString() : "", req.getLotQty())) {
//                    try {
//                        riRecord.setLotQty(new BigDecimal(req.getLotQty()));
//                    } catch (Exception e) {
//                    }
//                }
//                if (StringUtils.isNotEmpty(req.getCustomerNumber()) && !StringUtils.equals(riRecord.getCustomerNumber(), req.getCustomerNumber())) {
//                    riRecord.setCustomerNumber(req.getCustomerNumber());
//                }
//
//                if(StringUtils.isNotEmpty(req.getProgramCode()) && !StringUtils.equals(riRecord.getProgramCode(), req.getProgramCode())) {
//                    riRecord.setProgramCode(req.getProgramCode());
//                }
//            //}
//
//
//
//            if(!isNull(itemMaster)) {
//                if(StringUtils.isEmpty(riRecord.getCommRefNum()) || "T".equals(riSetup.getUseItemMasterCommRefNum())) {
//                    riRecord.setCommRefNum(itemMaster.getCommRefNum());
//                }
//                if(StringUtils.isEmpty(riRecord.getPartGroup()) || "T".equals(riSetup.getUseItemMasterPartGroup())) {
//                    riRecord.setPartGroup(itemMaster.getPartGroup());
//                }
//                if(StringUtils.isEmpty(riRecord.getPartFamily()) || "T".equals(riSetup.getUseItemMasterPartFamily())) {
//                    riRecord.setPartFamily(itemMaster.getPartFamily());
//                }
//                if(!isNullorEmpty(itemMaster.getDfltLocationAccept())) {
//                    riRecord.setLocationAccept(itemMaster.getDfltLocationAccept());
//                } else {
//                    if (!isNullorEmpty(riRecord.getWarehouse())) {
//                        List<GWarehouse> warehouseList = warehouseDAO.getWarehouse(riRecord.getWarehouse(), buList);
//                        if ( warehouseList!= null && warehouseList.size()>0) {
//                            riRecord.setLocationAccept(warehouseList.get(0).getLocationAccept());
//                        }
//                    }
//                }
//            }
//
//            // updateRelation and save the values passed in
//            if(StringUtils.isNotEmpty(req.getPartRevision()) && !StringUtils.equals(riRecord.getPartRevision(), req.getPartRevision())) {
//                riRecord.setPartRevision(req.getPartRevision());
//            }
//            if(StringUtils.isNotEmpty(req.getManufacturer()) && !StringUtils.equals(riRecord.getManufacturer(), req.getManufacturer())) {
//                riRecord.setManufacturer(req.getManufacturer());
//            }
//            if(StringUtils.isNotEmpty(req.getFactoryCode()) && !StringUtils.equals(riRecord.getFactoryCode(), req.getFactoryCode())) {
//                riRecord.setFactoryCode(req.getFactoryCode());
//            }
//            if(StringUtils.isNotEmpty(req.getLocation()) && !StringUtils.equals(riRecord.getLocation(), req.getLocation())) {
//                riRecord.setLocation(req.getLocation());
//            }
//            if(StringUtils.isNotEmpty(req.getSupplier()) && !StringUtils.equals(riRecord.getSupplier(), req.getSupplier())) {
//                riRecord.setSupplier(req.getSupplier());
//            }
//            if(StringUtils.isNotEmpty(req.getSiteCode()) && !StringUtils.equals(riRecord.getSiteCode(), req.getSiteCode())) {
//                riRecord.setSiteCode(req.getSiteCode());
//            }
//            if(StringUtils.isNotEmpty(req.getIitype()) && !StringUtils.equals(riRecord.getIitype(), req.getIitype())) {
//                riRecord.setIitype(req.getIitype());
//            }
//            if(StringUtils.isNotEmpty(req.getPartGroup()) && !StringUtils.equals(riRecord.getPartGroup(), req.getPartGroup())) {
//                riRecord.setPartGroup(req.getPartGroup());
//            }
//            if(StringUtils.isNotEmpty(req.getCommRefNum()) && !StringUtils.equals(riRecord.getCommRefNum(), req.getCommRefNum())) {
//                riRecord.setCommRefNum(req.getCommRefNum());
//            }
//            if(StringUtils.isNotEmpty(req.getProgramCode()) && !StringUtils.equals(riRecord.getProgramCode(), req.getProgramCode())) {
//                riRecord.setProgramCode(req.getProgramCode());
//            }
//            if(StringUtils.isNotEmpty(req.getReinspect())) {
//                String reinspect = req.getReinspect().toUpperCase();
//                if(reinspect.length() > 1) {
//                    reinspect = reinspect.substring(0, 1);
//                }
//                if("T".equals(reinspect)) {
//                    reinspect = "T";
//                } else {
//                    reinspect = "F";
//                }
//                if(!StringUtils.equals(riRecord.getReinspect(), reinspect)) {
//                    riRecord.setReinspect(req.getReinspect());
//                }
//            }
//
//
//
//            riRecord.setDateInsp(now);
//            riRecord.setStartedBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
//            riRecord.setInspBy(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
//            riRecord.setWhoModified(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
//            if(req.getSelectedSourceInspection() != null && req.getSelectedSourceInspection() != 0) {
//                RiRecord sourceInspection = receivingDAO.getRiRecord(req.getBusinessUnit(), req.getSelectedSourceInspection(), null);
//                if(sourceInspection !=  null) {
//                    riRecord.setSrcsn(sourceInspection.getRisn());
//                    riRecord.setSrcDateInserted(sourceInspection.getSrcDateInserted());
//                }
//            }
//            if("T".equals(riRecord.getFromHost()) && !"D365".equals(riRecord.getHostMrpType())) {
//                riRecord.setHostInspId(riRecord.getHostInspId() == null ? 1L : riRecord.getHostInspId() + 1);
//            }
//            if (doSave) {
//                receivingDAO.saveRiRecord(session, riRecord);
//
//                List<RiSubTierAssociation> riSubTierAssociations = req.getRiSubTierAssociations();
//                if (riSubTierAssociations != null && riSubTierAssociations.size() > 0) {
//                    SaveRiSubTierAssociationRequestDTO saveRiSubTierAssociation = new SaveRiSubTierAssociationRequestDTO();
//                    saveRiSubTierAssociation.setRiSubTierAssociations(req.getRiSubTierAssociations());
//                    saveRiSubTierAssociation.setRiRecordPk(riRecord.getRiRecordPk());
//                    saveRiSubTierAssociation.setRiRecordRevision(riRecord.getRevision());
//                    SaveRiSubTierAssociation(saveRiSubTierAssociation, isFromInterface);
//                }
//
//                // Only process serialList if it's not null
//                if (req.getSerialList() != null) {
//                    for (RiTransact rt : req.getSerialList()) {
//                        if (rt.getRiTransactPk() != 0) {
//                            transactMinInfo(rt, riRecord);
//                            rt.setWhoResp(isFromInterface ? EnumTypes.LOG_MESSAGE.SYSTEM.getValue() : userInfo.getLoginId());
//                            riTransactDAO.saveRiTransact(session, rt);
//                        }
//                    }
//                }
//
//            }
//        }
//
//        List<RICriteriaRecordDTO> recList = new ArrayList<>();
//        List<RiTransact> transactList = receivingDAO.getRiTransactList(session, riRecord.getReceiverNum(), businessUnit);
//        // convert to RICriteriaRecordDTO
//        if(req.isInitialize() || req.isPreview()) {
//
//            String commRefNum = riRecord.getCommRefNum();
//            String partGroup = riRecord.getPartGroup();
//
//            if(!isNull(itemMaster)) {
//                if(StringUtils.isEmpty(commRefNum)) {
//                    commRefNum = itemMaster.getCommRefNum();
//                }
//                if(StringUtils.isEmpty(partGroup)) {
//                    partGroup = itemMaster.getPartGroup();
//                }
//            }
//            Set<String> clauses = new HashSet<>();
//            List<PoLineClauseCodeRelationDTO> poClauses = null;
//            List<PartGroupClauseCodeRelationDTO> pgrpClauses = null;
//            if (StringUtils.isNotEmpty(riRecord.getPoNumber()) && riRecord.getLineNumber() != null) {
//                poClauses = receivingDAO.getPoLineClauseCodesForRiInitiation(session, buList, riRecord.getPoNumber(), riRecord.getLineNumber(), riRecord.getReleaseNum());
//            }
//            if (StringUtils.isNotEmpty(riRecord.getPartGroup())) {
//                pgrpClauses = gPartGroupDAO.listPartGroupClauseCodeRelations(session, riRecord.getPartGroup(), buList);
//            }
//
//            // Clauses
//            if (req.isInitialize()) {
//                if (poClauses != null) {
//                    for (PoLineClauseCodeRelationDTO poDto : poClauses) {
//                        if (clauses.contains(poDto.getClauseCode())) {
//                            continue;
//                        }
//                        copyClause(session, riRecord.getRisn(), businessUnit, poDto.getClauseCode(), poDto.getClauseMtsn(), poDto.getOrigBusinessUnit(), poDto.getAttachmentGrp());
//                        clauses.add(poDto.getClauseCode());
//                    }
//                }
//                if (pgrpClauses != null) {
//                    for (PartGroupClauseCodeRelationDTO pgDto : pgrpClauses) {
//                        if (clauses.contains(pgDto.getClauseCode())) {
//                            continue;
//                        }
//                        copyClause(session, riRecord.getRisn(), businessUnit, pgDto.getClauseCode(), pgDto.getClauseMtsn(), pgDto.getOrigBusinessUnit(), pgDto.getAttachmentGrp());
//                        clauses.add(pgDto.getClauseCode());
//                    }
//                }
//            }
//            /**
//             *
//             */
//            List<InspectionPlanDTO> res = getCriteriaList(session, buList, riSetup, riRecord, "T".equals(req.getFaiIncomplete()), isFromInterface);
//            response = checkIfInspectionPlanDTOisEmptyOrNot(res, riSetup, riRecord, gBusinessUnit, businessUnit, session, buList, itemMaster);
//            if(!isNullorEmpty(response.getMessage())) {
//                return response;
//            }
//
//            String busUnit;
//            if("T".equals(gBusinessUnit.getControlInspectionsAtMbu()) && gBusinessUnit.getParentBu() != null) {
//                busUnit = gBusinessUnit.getParentBu();
//            } else {
//                busUnit = gBusinessUnit.getBusinessUnit();
//            }
//
//            RiMaster riMaster = getRiMaster(session, riRecord, riSetup, busUnit, gBusinessUnit.getActivateSupplierBySiteCode(), "A");
//            if(riMaster == null){
//                String riMasterBU = "T".equals(gBusinessUnit.getControlInspectionsAtMbu()) ?
//                        businessUnitService.getValidParentBu(gBusinessUnit) : businessUnit;
//                RiSampleLevelSaveUpdateRequestDTO riMasterCreateRequest = riCodeMaintenanceService.buildRiMasterSampleLevelDTO(riRecord, riSetup, riMasterBU, true, null);
//                RiSampleLevelSaveUpdateRequestDTO riMasterCreateResponse = riCodeMaintenanceService.saveUpdateRiSampleLevel(riMasterCreateRequest);
//                riMaster = riMasterCreateResponse.getRiMaster();
//            }
//
//            //
//            long ordCnt = 0;
//
//            //filter
//            this.filterSpecificCriteria(res, riRecord.getLotQty());
//            for(InspectionPlanDTO dto : res) {
//                ReceiverResult receiverResult;
//                if ("S".equals(riRecord.getInspOrigin())) {
//                    receiverResult = new RiSrcResult();
//                } else {
//                    receiverResult = new RiResult();
//                }
//
//                List<RiNumResult> numList = new ArrayList<>();
//
//                ordCnt += 10;
//                logger.debug(" aaCriteriaRows start--------------");
//                addCriteriaRows(session, doSave, receiverResult, numList, riRecord, riSetup, riMaster, ordCnt, dto, transactList, buList, req.isInitialize(), isFromInterface);
//                logger.debug(" aaCriteriaRows end--------------");
//                if(!"H".equals(receiverResult.getCritType())) {
//                    for(RiNumResult numRes : numList) {
//                        RICriteriaRecordDTO critRec = new RICriteriaRecordDTO();
//                        copyProperties(receiverResult, critRec);
//
//                        critRec.setSerialNum(numRes.getSerialNum());
//                        critRec.setPiece(numRes.getPiece());
//                        critRec.setMeasure(numRes.getMeasure());
//                        critRec.setSpecMin(dto.getSpecMin());
//                        critRec.setTarget(dto.getTarget());
//                        critRec.setSpecMax(dto.getSpecMax());
//                        critRec.setUnits2(dto.getUnits2());
//                        critRec.setMinDecimalPrecision(dto.getMinDecimalPrecision());
//                        critRec.setPreloadQtyType(dto.getPreloadQtyType());
//                        critRec.setNumberRowsPerPiece(dto.getNumberRowsPerPiece());
//                        critRec.setMeasurementType(numRes.getMeasurementType());
//                        critRec.setActionCode(numRes.getActionCode());
//                        critRec.setFindingCode(numRes.getFindingCode());
//                        critRec.setRiNumResultPk(numRes.getRiNumResultPk());
//                        critRec.setNumCritType(numRes.getCritType());
//                        critRec.setCritDesc(dto.getCritDesc());
//                        critRec.setNumResultSn(numRes.getNumResultSn());
//                        critRec.setInstMtsn(dto.getInstMtsn());
//                        critRec.setAttachmentGrp(dto.getAttachmentGrp());
//                        critRec.setAttachmentGrpViewable(dto.getAttachmentGrpViewable());
//                        critRec.setToleranceType(dto.getToleranceType());
//                        critRec.setFirstarticle(dto.getFirstarticle());
//                        critRec.setMachineDataTestName(dto.getMachineDataTestName());
//                        critRec.setMachineCapable(dto.getMachineCapable());
//                        critRec.setMachineDataDeviceId(dto.getMachineDataDeviceId());
//                        critRec.setMachineDataRetrievalMethod(dto.getMachineDataRetrievalMethod());
//                        if ("X".equals(receiverResult.getCritType())) {
//                            critRec.setCritDesc(receiverResult.getBlankCritDesc());
//                        }
//                        critRec.setGdtPrimary(dto.getGdtPrimary());
//                        critRec.setGdtDescription(dto.getGdtDescription());
//                        recList.add(critRec);
//                    }
//                }
//            }
//            //Remove the hidden criteria
//            removeHiddenCriteria(res);
//
//
//
//
//        } else {
//           // if(req.isInitialize()) {
//                //validate the serial numbers passed in
//                if (!"T".equals(req.getReinspect()) && !"N".equals(riSetup.getCheckDupPnSn())) {
//                    List<String> serialNumbers = getSerialList(req.getSerialList());
//                    if (serialNumbers != null && !serialNumbers.isEmpty()) {
//                        List<RiTransact> curList = receivingDAO.getRiTransactForListActive(session, riRecord.getPartNumber(), buList, riRecord.getReceiverNum(), serialNumbers, riRecord.getInspOrigin());
//
//                        if (!curList.isEmpty()) {
//                            if ("M".equals(riSetup.getCheckDupPnSn())) {
//                                response.setMessage("DUP_SN_FOR_INSPECT_WARN");
//                            } else {
//                                response.setMessage("DUP_SN_FOR_INSPECT");
//                            }
//                            return response;
//                        }
//                    }
//                }
//
//                if(req.isCheckForAutomation() && !"S".equals(riRecord.getInspOrigin())) {
//                    boolean isFaiRequired = this.isFaiRequired(riRecord, riSetup, buList);
//                    if(!isFaiRequired) {
//                        //Check for automated completion using certified supplier and part
//                        if("T".equals(gBusinessUnit.getAutoProcessRiCertClose())) {
//                            boolean supplierCertified = isSupplierCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
//                            boolean partNonCertified = !isReceiverPartCertified(riRecord, "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()), "T".equals(gBusinessUnit.getHostOrganizationAslEnabled()), supplierCertified);
//                            if(supplierCertified || !partNonCertified) {
//                                if("T".equals(gBusinessUnit.getAutoProcessRiCertNotPnF()) && supplierCertified ) {
//                                    //Do not automate
//                                    if(!partNonCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else {
//                                        //Do Nothing
//                                    }
//                                } else { //if("F".equals(gBusinessUnit.getAutoProcessRiCertNotPnF())){
//                                    //vaidate RI_PARAMETER
//                                    //requirement AG-40186-0015.14 - AG-40186-0015.23
//                                    if("S".equals(riSetup.getUseSupOrPnCert()) && supplierCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else if("P".equals(riSetup.getUseSupOrPnCert()) && !partNonCertified) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    } else if("B".equals(riSetup.getUseSupOrPnCert()) && (supplierCertified || !partNonCertified)) {
//                                        response.setMessage("RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART");
//                                        return response;
//                                    }
//                                }
//                            } else {
//                                //Do nothing
//
//                            }
//                        }
//                        //Check for automated completion using matching completed source inspection
//                        if("T".equals(gBusinessUnit.getAutoProcessRiSrcClose())) {
//                            List<RiRecord> matchedSourceInspections = receivingDAO.getMatchingSourceInspection(riRecord.getBusinessUnit(), riRecord.getPoNumber(), riRecord.getPartNumber(), riRecord.getSupplier(), riRecord.getSiteCode(), riRecord.getLotQty(), "T".equals(gBusinessUnit.getActivateSupplierBySiteCode()));
//                            if ((!matchedSourceInspections.isEmpty()) && (matchedSourceInspections.size() > 0)) {
//                                RiRecord sourceInspection = matchedSourceInspections.get(0);
//                                response.setSourceInspection(sourceInspection.getReceiverNum());
//                                response.setMessage("MATCHING_SOURCE_INSPECTION_FOUND");
//                                return response;
//                            }
//                        }
//                    }
//                }
//
//                String criteriaValidationMessage = validateIfCriteriaExistsForReceiver(session, riRecord, riSetup, req.getFaiIncomplete(), buList, isFromInterface);
//                if(!isNullorEmpty(criteriaValidationMessage)) {
//                    response.setMessage(criteriaValidationMessage);
//                    return response;
//                }
//
//            if(riRecord.getQtyOpen().compareTo(BigDecimal.ZERO) != 0) { //req.isInitialize() &&
//                riRecord.setInspStatus("S");
//            }
//           // }
//            boolean isRiNumResultEmpty = (riResultDAO.getRiNumResults(req.getRisn(), req.getBusinessUnit()).isEmpty());
//
//            List<Long> existingRiNumResultPkList = new ArrayList<>();
//            boolean isRiNumResultPartiallyEmpty = false;
//            if(!isRiNumResultEmpty) {
//                existingRiNumResultPkList = riResultDAO.getExistingCriteriaPkList(businessUnit, riRecord.getRisn(),
//                        "S".equals(riRecord.getInspOrigin()) ? "RI_SRC_RESULT" : "RI_RESULT");
//                Long expectedRiNumResultCount = receivingDAO.getExpectedRiNumResultCount(buList, req.getRisn(), riRecord.getInspOrigin());
//                isRiNumResultPartiallyEmpty = expectedRiNumResultCount.compareTo((long) existingRiNumResultPkList.size()) > 0;
//            }
//
//            if(isRiNumResultEmpty) {
//                List<InspectionPlanDTO> res = getCriteriaList(session, buList, riSetup, riRecord, "T".equals(req.getFaiIncomplete()), isFromInterface);
//                response = checkIfInspectionPlanDTOisEmptyOrNot(res, riSetup, riRecord, gBusinessUnit, businessUnit, session, buList, itemMaster);
//                if (!isNullorEmpty(response.getMessage())) {
//                    return response;
//                }
//                //filter
//                this.filterSpecificCriteria(res, riRecord.getLotQty());
//                populateRiNumResultForRiRecordsWithStartedState(session, riRecord, businessUnit, res, transactList, isFromInterface, true);
//            } else if(isRiNumResultPartiallyEmpty) {
//                addAdditionalCritsToRiNumResult(session, riRecord, businessUnit, existingRiNumResultPkList, transactList, isFromInterface);
//            }
//            // Pull from RI_RESULT
//            if(!req.isPreview()){
//                recList = receivingDAO.getRiCriteriaRecords(session, buList, req.getRisn(), "T".equals(riSetup.getReqCritApproval()), riRecord.getInspOrigin());
//            }
//        }
//        calculateStandardDeviationForRI(recList);
//        response.setRiCriteriaRecords(recList);
//
//        // After criteria is loaded successfully during initiation, auto-change status to "S" if autoChangeStatusToStarted
//        if(req.isInitialize() && isNullorEmpty(response.getMessage()) && Boolean.TRUE.equals(req.getAutoChangeStatusToStarted())) {
//            logger.info("Auto-changing inspection status to S for RISN: " + riRecord.getRisn());
//            riRecord.setInspStatus("S");
//            riRecord.setWhoModified(userInfo.getLoginId());
//            receivingDAO.saveRiRecord(session, riRecord);
//            response.setRiRecord(riRecord);
//        }
//
//        return response;
//    } */
}
