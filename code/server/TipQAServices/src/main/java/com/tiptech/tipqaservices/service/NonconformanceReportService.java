// LINT_TAG D35E068110C07407891209CAD7DD24935DBE472E40A964FD6B03000B67C5EC5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonFactory;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorReportSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NcProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.NcTracePopupDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AmMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.NCLabel;
import com.tiptech.tipqadatamodel.domain.NcActivityLog;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcCaPopup;
import com.tiptech.tipqadatamodel.domain.NcConclusionPopup;
import com.tiptech.tipqadatamodel.domain.NcClsPopup;
import com.tiptech.tipqadatamodel.domain.NcCostPopup;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup2;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import com.tiptech.tipqadatamodel.domain.NcGenericPop10;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.NcPdPopup;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NcGenericPop7;
import com.tiptech.tipqadatamodel.domain.GDllCodes;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.Common5WhyPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.dto.LayoutViewDTO;
import com.tiptech.tipqadatamodel.dto.NCDailyActivityLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.NCToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcAgingRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCaPopupPrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcCauseCaPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcClsPopup1ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcConclusionPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.NcConProdPopupPrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcCreatePreDispPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcCreatePreDispReportDTO;
import com.tiptech.tipqadatamodel.dto.NcCustInterfacePopup2ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcDisPopupPrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcFailureLevelPopupDTO;
import com.tiptech.tipqadatamodel.dto.NcGenPop1PrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcGenericPop5ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcHistoryReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataDTO;
import com.tiptech.tipqadatamodel.dto.NcListingReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoListDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessreportHeaderContentDTO;
import com.tiptech.tipqadatamodel.dto.NcReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSupplierInformationDTO;
import com.tiptech.tipqadatamodel.dto.NcTaskPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.NcToCaRelDataSourceDTO;
import com.tiptech.tipqadatamodel.dto.NcToCaReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcToChRelationDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.NcagingGroupDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SubassyComponentPartInfoDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.WhyPopUpDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterRequestDTO;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcClosureReportDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcDfctCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.NcDispositionReportDTO;
import com.tiptech.tipqaservices.dto.NcTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.CSVField;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.removeTrailingBrTagsFromText;
import static java.util.Objects.isNull;

@Service(value = "NonconformanceReportService")
@Scope("singleton")
public class NonconformanceReportService {
    
    final static Logger logger = LogManager.getLogger(NonconformanceReportService.class);
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;
    
    @Autowired
    DateUtils dateUtils;

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
       
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private AccessControlDAO accessConterolDAO;

    @Autowired
    private NcProcessReportDAO ncProcessReportDAO;

    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private DefectCodesDAO defectCodesDAO;
    
    @Autowired
    private GCauseCodesDAO causeCodesDAO;
    
    @Autowired
    private GProcessCodesDAO processCodesDAO;
    
    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;
    
    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;
    
    @Autowired
    private GVendorReportSetupDAO gVendorReportSetupDAO;
    
    @Autowired
    private GVendorDAO gVendorDAO;
    
    @Autowired
    AttachmentsService attachmentsService;
    
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired 
    private SupplierMasterDAO supplierMasterDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    private UserService userService;

    @Autowired
    CSVFileGenerateService csvFileGenerateService;

    @Autowired
    NcTracePopupDAO ncTracePopupDAO;

    @Autowired
    UtilService utilService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGrpDao;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private GDllCodesDAO gDllCodesDAO;


    @Transactional
    public ReportResponseDTO generateNcReportFromUI(NcReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        
        if ("listOfAllNc".equals(request.getReportOption())) {
            response = fillJasperReportForAllNc(session, request.getNcsnList(), request.getBusinessUnit(), request.isShowSqlQueryOnReport());
        } else {
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReport" + File.separator + "ncProcessReport.jasper";
            String reportTempFolder = webAppContextPath + "WEB-INF"+File.separator+"reports"+File.separator+"NonConformanceProcReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF"+File.separator+"reports");
            String strDate = getCurrentLocalDateTimeStamp();
            String zipFileName = "NonconformanceProcessReports";
            String folderName = zipFileName+ "_" +strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if(file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Long> ncSnList = request.getNcsnList();
                List<Triple<Long, ReportResponseDTO, List<Long>>> reports = new ArrayList<>();
                for(Long ncsn : ncSnList) {
                    List <Long> attachmentList = new ArrayList<>();
                    NcReportRequestDTO req = new NcReportRequestDTO();
                    PropertyHelper.copyProperties(request, req);
                    req.setNcsn(ncsn);
                    ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(session, compiledReportFilePath, req, attachmentList);
                    reports.add(Triple.of(ncsn, responsePdf, attachmentList));
                }

                for(Triple<Long, ReportResponseDTO, List<Long>> triple : reports) {
                    ReportResponseDTO responsePdf = triple.getMiddle();
                    List<Long> attachmentList = triple.getRight();
                    if (ncSnList.size() == 1 && (!request.isPrintRelatedAttachments() || (request.isPrintRelatedAttachments() && attachmentList.isEmpty()))) {
                        response = responsePdf;
                        return response;
                    }

                    String insideFolderName = responsePdf.getFilename().replace(".pdf", "");
                    File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                    if (insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualfolderPath + File.separator + insideFolderName
                                + File.separator + responsePdf.getFilename());
                        if(responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (request.isPrintRelatedAttachments()) {
                            for (Long attachmentGroup : attachmentList) {
                                AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
                                attachmentRequest.setAttachmentGrp(attachmentGroup);
                                attachmentRequest.setBusinessUnit(request.getBusinessUnit());
                                attachmentRequest.setrStatus("A");
                                attachmentRequest.setModuleType("NC");
                                List<AttachmentResponseDTO> attachmentResponseList = getAttachmentListForNcReport(attachmentRequest);
                                for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                    if("T".equals(attachmentResponse.getStoreFile())) {
                                        OutputStream attachmentOutputStream = new FileOutputStream(actualfolderPath + File.separator + insideFolderName
                                                + File.separator + attachmentResponse.getFilename());
                                        if(attachmentResponse.getAttachment() != null) {
                                            attachmentOutputStream.write(attachmentResponse.getAttachment());
                                        }
                                        attachmentOutputStream.close();
                                    }
                                }
                            }
                        }
                    } else {
                        //TODO
                        throw new IOException("No write permission");
                    }
                }

                if(!reports.isEmpty()) {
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
                }  else {
//                    response = responsePdf;
                  // TODO: no selection found.
                    response.setFilename("No selection found.pdf");
                }
            } else {
                //TODO
                throw new IOException("No write permission");
            }  
        }
        return response;
    }
    
    public ReportResponseDTO fillJasperReportForAllNc(Session session, List<Long> ncsnList, String businessUnit, boolean showSqlQuery) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(session, businessUnit);
        /* Fetching All NC Records */
        List<Nonconform> ncRecords = nonconformanceDAO.getNonconformance(session, ncsnList, businessUnitList);
        ncRecords = timeZoneConvertService.convertTimeZoneForNonConforms(ncRecords);

        /* Convert List to JRBeanCollectionDataSource */
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(ncRecords);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", itemsJRBean);
        String sqlString = "";
        if(showSqlQuery) {
            sqlString = nonconformanceDAO.getAllNcListQuery();
        }
        parameters.put("sqlString", sqlString);

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "ncProcessReport" + File.separator + "ncProcessReportForAllNc.jasper";
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdfCustomFont(jasperPrint, response, "NC_Process_Report_For_All_NC.pdf", "Source Han Sans");

        return response;
    }

    private boolean is5WhySelectedInAnyTab(NcType ncType) {
        return ncType.getTypePrePopup().equals(EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue()) || ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue())
                || ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue()) || ncType.getTypePurchPopup().equals(EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue())
                || ncType.getTypeClsPopup().equals(EnumTypes.TIP_POPUPS_TYPES.FIVE_WHY_POPUP.getValue());
    }

    private ReportResponseDTO fillJasperReportFromUI(Session session, String compiledReportFilePath, NcReportRequestDTO request, List<Long> attachmentList) throws Exception {
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(session, request.getBusinessUnit());
        Nonconform ncRecordFromDb = nonconformanceDAO.getNonconformance(session, request.getNcsn(), request.getBusinessUnit());
        // fetch supplier name since NONCONFORM table does not store it.
        if(!isNullorEmpty(ncRecordFromDb.getNcSupplier())){
            GVendor supplier = getGVendor(ncRecordFromDb.getNcSupplier(), request.getBusinessUnit());
            if(!isNull(supplier) && !isNullorEmpty(supplier.getVName())) {
                ncRecordFromDb.setSupplierName(supplier.getVName());
            }
        }
        Nonconform ncRecord = new Nonconform();
        BeanUtils.copyProperties(ncRecordFromDb, ncRecord);
        GItemMaster itemMaster = itemDAO.getItemMaster(ncRecord.getNcPn(), buList, session);
        if(!isNull(ncRecord.getAttachGrpAppr())  && (ncRecord.getAttachGrpAppr() > 0)){
            attachmentList.add(ncRecord.getAttachGrpAppr());
        }
        if(itemMaster != null) {
            ncRecord.setNcPnDesc(itemMaster.getPartDesc());
        }
        NcType ncType = null;
        if (!isNull(ncRecord)) {
            ncType = ncTypeDAO.getNcType(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
        }
        //Using a default ncProcessReportType. Will use type from request DTO after that is completed.
        NcProcessReport ncProcessReport = ncProcessReportDAO.getNcProcessReportRecordData(session, request.getReportType(), businessUnitService.getBusinessUnitList(request.getBusinessUnit()));
        List<String> selectedLetters = null;
        if(request.isIncludeSerials() && request.getSelectedLetters() != null && !request.getSelectedLetters().isEmpty()) {
            selectedLetters = request.getSelectedLetters();
        }
        List <NcProcessReport> ncProcessReportTypeDataSource = new ArrayList<>();
        boolean printSubassy = request.isShowSubassy();
        List<NcSupplierInformationDTO> supplierData = null;
        if("N".equals(ncProcessReport.getNcRptIntExt()) && ncRecord.getNcSupplier() != null) {
            supplierData = new ArrayList<>();
            GVendorSites siteDB = null;
            GVendor vendor = getGVendor(ncRecord.getNcSupplier(), request.getBusinessUnit());
            if(!isNull(vendor)) {
                if (!isNullorEmpty(ncRecord.getSiteCode())) {
                    siteDB = gVendorSitesDAO.getVendorDetails(session, vendor.getBusinessUnit(), ncRecord.getSiteCode(), ncRecord.getNcSupplier());
                } else {
                    List<GVendorSites> siteDBList = gVendorSitesDAO.getVendorSiteDetails(session, vendor.getBusinessUnit(), ncRecord.getNcSupplier(), "T");
                    if (siteDBList != null && !siteDBList.isEmpty()) {
                        siteDB = siteDBList.get(0);
                    }
                }
            }
            if(siteDB != null && vendor != null) {
                GVendorReportSetup vReportSetup = gVendorReportSetupDAO.getGVendorReportSetup(session, ncRecord.getBusinessUnit(), ncRecord.getNcSupplier(), siteDB.getSiteCode());
                NcSupplierInformationDTO ncSupplierInformationDTO = new NcSupplierInformationDTO();
                ncSupplierInformationDTO.setVendorName(vendor.getVName());
                String str = "";
                str += formatObjectToString(siteDB.getAdd1()) + System.getProperty("line.separator");
                str += formatObjectToString(siteDB.getAdd2()) + System.getProperty("line.separator");
                str += formatObjectToString(siteDB.getAdd3()) + System.getProperty("line.separator");
                str += formatObjectToString(siteDB.getAdd4()) + System.getProperty("line.separator");
                str += formatObjectToString(siteDB.getAdd5()) + System.getProperty("line.separator");
                str += formatObjectToString(siteDB.getAdd6());
                ncSupplierInformationDTO.setVendorAddresses(str);
                String str2 = formatObjectToString(siteDB.getCity());
                if(str2.length() > 0 && siteDB.getState() != null) {
                    str2 += ", ";
                }
                str2 += formatObjectToString(siteDB.getState());
                str2 += " " + formatObjectToString(siteDB.getZip());
                ncSupplierInformationDTO.setVendorSecondAddress(str2);
                if(vReportSetup != null) {
                    String str3 = "";
                    str3 += formatObjectToString(vReportSetup.getVQualFirst());
                    str3 += " " + formatObjectToString(vReportSetup.getVQualLast());
                    ncSupplierInformationDTO.setVendorQualName(str3);
                }
                supplierData.add(ncSupplierInformationDTO);
            }
        }
        JRBeanCollectionDataSource supplierAddressDataSource = new JRBeanCollectionDataSource(supplierData);
        
        //NC Report Header Datas
        ArrayList<NcProcessreportHeaderContentDTO> headerContents = new ArrayList<>();
        headerContents.add(getHeaderContents(ncRecord));
        
        //NC Identification Data
        ArrayList<Nonconform> ncIdentificationData = new ArrayList<>();
        //fillIdentificationData(ncIdentificationData, ncRecord, reportLabels);

        // Retrieving multiple associated work order and printing them together to save space
        List<String> multipleWo = nonconformanceDAO.getAssociatedWorkOrders(ncRecord.getNcsn(), ncRecord.getBusinessUnit(),
                userService.getParentBusinessUnit(ncRecord.getBusinessUnit())).stream().map(x -> x.getWorkOrder()).collect(Collectors.toList());
        if (!isNullorEmpty(ncRecord.getWorkOrder())) {
            multipleWo.add(ncRecord.getWorkOrder());
        }
        multipleWo = multipleWo.stream().distinct().collect(Collectors.toList());
        ncRecord.setWorkOrder(multipleWo.size() > 0 ? String.join(", ", multipleWo) : null);

        List<String> multipleReceiver = nonconformanceDAO.getNcMultipleAssociatedReceivers(ncRecord.getNcsn(), ncRecord.getBusinessUnit()).stream().map(x -> x.getReceiverNum()).collect(Collectors.toList());;
        if (!isNullorEmpty(ncRecord.getNcRecNum())) {
            multipleReceiver.add(ncRecord.getNcRecNum());
        }
        multipleReceiver = multipleReceiver.stream().distinct().collect(Collectors.toList());
        ncRecord.setNcRecNum(multipleReceiver.size() > 0 ? String.join(", ", multipleReceiver) : null);
        String workCenter = ncRecord.getWorkCenter();
        if (!isNullorEmpty(workCenter)) {
            GWorkCenter wcRec = workCenterDAO.getWorkCenter(ncRecord.getWorkCenter(), buList);
            if (wcRec != null) {
                ncRecord.setWorkCenter(new StringBuilder(workCenter)
                        .append(" - ")
                        .append(wcRec.getWcDesc())
                        .toString());
            }
        }

        ncIdentificationData.add(ncRecord);

        ncIdentificationData = timeZoneConvertService.convertTimeZoneForNonConforms(ncIdentificationData);
        JRBeanCollectionDataSource ncIdentificationDataSource = new JRBeanCollectionDataSource(ncIdentificationData);
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(ncType.getNcTypePk(), ncType.getTypeRev(), "NC",
                        "ncIdentification", ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        List <DataSegmentForReportDTO> identificationDataSegmentList = null;
        if (shouldLoadCustomElement(customElementResponse)) {
            customElementResponse = customDataCaptureService.getCustomElementsWithoutDrawerElements(customElementResponse, "ncIdentification", "adminDrawerView", ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
            if(shouldLoadCustomElement(customElementResponse)) {
            identificationDataSegmentList = getDataSegmentFieldsList(customElementResponse, ncRecord.getNcsn(),
                    "ncIdentification", null, 0, ncRecord.getBusinessUnit(), attachmentList);
        }
        }

        List<String> reportableStatusList = Arrays.asList( "CLS", "WCL", "WA", "WD");


        ArrayList<Nonconform> ncProcessingDatesData = new ArrayList<>();
        ncProcessingDatesData.add(ncRecord);
        ncProcessingDatesData = timeZoneConvertService.convertTimeZoneForNonConforms(ncProcessingDatesData);
        JRBeanCollectionDataSource ncProcessingDatesDataSource = new JRBeanCollectionDataSource(ncProcessingDatesData);

        //NC Create/Predisp data
        ArrayList<NcCreatePreDispPrintDTO> ncPredispData = new ArrayList<>();
        fillCreatePreDispDataFromUI(ncPredispData, ncRecord, printSubassy, selectedLetters, "T".equals(ncProcessReport.getSuppressSubassy()), attachmentList, ncType.getNcTypePk(), reportableStatusList.contains(ncRecord.getNcStatus()) && request.isCustomerReportable(), ncType,
                request.isIncludePopUpInformation() && "T".equals(ncType.getPrintPrePop()), request.getReqiuredLineInPre());
         // OT - 39335 - Commented code 
//        if(ncPredispData.isEmpty()) {
//            ncProcessReport.setShowCreatePre("F");
//        }
        JRBeanCollectionDataSource nc5WhyPopUpDataSource = null;
        if(request.isIncludePopUpInformation() && is5WhySelectedInAnyTab(ncType)) {
            List<WhyPopUpDTO> nc5WhyPopUpData = new ArrayList<>();
            List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());

            for (Ncline ncLetter : nclines) {
                if (request.isIncludePopUpInformation()) {
                    Get5WhyPopupRequestDTO params = new Get5WhyPopupRequestDTO(ncLetter.getNcLetter(), ncLetter.getNcsn(), "NC", ncLetter.getBusinessUnit(), false, "A");
                    List<Common5WhyPopupResponseDTO> whyPopUPList = commonCodeMaintService.get5WhyPopupData(params).getWhyPopUPList();
                    if(whyPopUPList.size() > 0) {
                        Common5WhyPopupResponseDTO common5WhyPopupResponseDTO = whyPopUPList.get(0);
                        WhyPopUpDTO whyPopUpDTO = commonCodeMaintService.fill5WhyPopupData(common5WhyPopupResponseDTO);
                        whyPopUpDTO.setLetter(ncLetter.getNcLetter());
                        nc5WhyPopUpData.add(whyPopUpDTO);
                    }
                }
            }
            nc5WhyPopUpDataSource = new JRBeanCollectionDataSource(nc5WhyPopUpData);
        }

        JRBeanCollectionDataSource ncCreatePredispDataSource = new JRBeanCollectionDataSource(ncPredispData);

        //NC Disposition data
        ArrayList<NcDispositionReportDTO> ncDispositionData = new ArrayList<>();
        fillDispositionDataFromUI(
                ncDispositionData, ncRecord, printSubassy, selectedLetters, "T".equals(ncProcessReport.getShowBlankWd()),
                "T".equals(ncProcessReport.getSuppressSubassy()), attachmentList, ncType.getNcTypePk(),
                reportableStatusList.contains(ncRecord.getNcStatus()) && request.isCustomerReportable(),
                request.isIncludePopUpInformation(), ncType, request.getReqiuredLineInDisp()
        );
        JRBeanCollectionDataSource ncDispositionDataSource = null;

        // OT - 39335 - Commented code
//        if(("F".equals(ncProcessReport.getShowDisposition()) && "F".equals(ncProcessReport.getShowBlankWd())) || ncDispositionData.isEmpty()) {
//            ncProcessReport.setShowDisposition("F");
//        } else {
//            ncProcessReport.setShowDisposition("T");
//        }
        if (!ncDispositionData.isEmpty()) {
            ncDispositionDataSource = new JRBeanCollectionDataSource(ncDispositionData);
        }

        //NC Cause/Corrective action data
        ArrayList<NcCauseCaPrintDTO> ncCauseCa = new ArrayList<>();
        fillNcCauseCaFromUI(session, ncCauseCa, ncRecord, selectedLetters, "T".equals(ncProcessReport.getShowBlankWca()),
                attachmentList, ncType.getNcTypePk(), reportableStatusList.contains(ncRecord.getNcStatus()) && request.isCustomerReportable(),
                request.isIncludePopUpInformation() && "T".equals(ncType.getPrintCaPop()), ncType, request.getReqiuredLineInCaCo()
        );
         // OT - 39335 - Commented code 
//        if(("F".equals(ncProcessReport.getShowCauseCa()) && "F".equals(ncProcessReport.getShowBlankWca())) || ncCauseCa.isEmpty()) {
//            ncProcessReport.setShowCauseCa("F");
//        } else {
//            ncProcessReport.setShowCauseCa("T");
//        }
        JRBeanCollectionDataSource ncCauseCaDataSource = new JRBeanCollectionDataSource(ncCauseCa);
           
        //NC Approval Data        
        List<NcAppr> approvalRows = nonconformanceDAO.getNcApprovals(session, ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        approvalRows = timeZoneConvertService.convertTimeZoneForNcAppr(approvalRows);
        String approvalComments = (memoService.getMemoText(session, new MemoRequestDTO("NC", "A", isNull(ncRecord.getApprovalMtsn())? 0 : ncRecord.getApprovalMtsn()), ncRecord.getBusinessUnit(), false).getText());
        approvalComments = utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(approvalComments));
        List<String> approvalAttachments = new ArrayList<>();
        fillApprovalData(approvalAttachments, ncRecord);
        if("T".equals(ncProcessReport.getShowBlankWa()) && approvalRows.isEmpty()) {
           approvalRows.add(new NcAppr());
       }
         // OT - 39335 - Commented code  
//        if(("F".equals(ncProcessReport.getShowApprovals()) && "F".equals(ncProcessReport.getShowBlankWa())) || approvalRows.isEmpty()) {
//            ncProcessReport.setShowApprovals("F");
//        } else {
//            ncProcessReport.setShowApprovals("T");
//        }
        JRBeanCollectionDataSource ncApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
        
        //NC Closure Data        
        ArrayList<NcClosureReportDTO> ncClosureData = new ArrayList<>();
        fillNcClosureDataFromUI(ncClosureData, ncRecord, selectedLetters, "T".equals(ncProcessReport.getShowBlankWcl()),
                attachmentList, ncType.getNcTypePk(), request.isCustomerReportable(),
                request.isIncludePopUpInformation() && "T".equals(ncType.getPrintClsPop()),
                ncType, request.isIncludePopUpInformation(), request.getReqiuredLineInCls()
        );
         // OT - 39335 - Commented code 
//        if(("F".equals(ncProcessReport.getShowClosure()) && "F".equals(ncProcessReport.getShowBlankWcl())) || approvalRows.isEmpty()) {
//            ncProcessReport.setShowClosure("F");
//        } else {
//            ncProcessReport.setShowClosure("T");
//        }
        JRBeanCollectionDataSource ncClosureDataSource = null;
        if(!ncClosureData.isEmpty()) {
            ncClosureDataSource = new JRBeanCollectionDataSource(ncClosureData);
        }
        
        //NC Action History Data        
        ArrayList<NcAging> ncHistoryData = new ArrayList<>();
        fillNcActionHistory(ncHistoryData, ncRecord);
        ncHistoryData = timeZoneConvertService.convertTimeZoneForNcAging(ncHistoryData);
        JRBeanCollectionDataSource ncActionHistoryDataSource = new JRBeanCollectionDataSource(ncHistoryData);
        
        //NC Task Plan Data        
        ArrayList<NcTaskPlanReportDTO> ncTaskPlanData = new ArrayList<>();
        fillTaskPlanData(ncTaskPlanData, ncRecord, "T".equals(ncProcessReport.getPrintTaskPlanEnd()) ? attachmentList : new ArrayList<>(), selectedLetters);
        JRBeanCollectionDataSource ncTaskPlanDataSource = !ncTaskPlanData.isEmpty() ? new JRBeanCollectionDataSource(ncTaskPlanData) : null;

        // get NcHoldRel
        NcHoldRel ncHoldRel = nonconformanceDAO.getHoldRelNc(request.getNcsn(), request.getBusinessUnit());
        boolean isNcOnHold = false;
        if (ncHoldRel != null && "T".equals(ncHoldRel.getIsOnHold())) {
            isNcOnHold = true;
            ncHoldRel = timeZoneConvertService.convertTimeZoneForNcHoldRel(ncHoldRel);
        }
        
        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("reportHeader", "Nonconformance Process Report");
        parameters.put("ncNumber", ncRecord.getNcnumber());
        parameters.put("revision", String.valueOf(ncRecord.getNcRev()));
        parameters.put("assignedTo", ncRecord.getNcWhoResp());
        
        if("N".equals(ncProcessReport.getNcRptIntExt()) && !isNullorEmpty(ncRecord.getNcSupplier())){
            parameters.put("supplierName", ncRecord.getNcSupplier());
            if(!isNullorEmpty(ncRecord.getSiteCode())){
                SiteDetailsResultDTO site = supplierMasterDAO.getSiteDetails(session, buList, ncRecord.getNcSupplier(), ncRecord.getSiteCode(), true);
                parameters.put("supplierAddress", site.getAdd1());
                parameters.put("supplierState", site.getCity() + ", " + site.getState() + " " + site.getZip()); 
            } 
        }
        parameters.put("initiatedBy", ncRecord.getNcInspector());
        parameters.put("status", getConvertedNcStatus(ncRecord.getNcStatus()));
        parameters.put("businessUnit", ncRecord.getBusinessUnit());
        parameters.put("ncQty", ncRecord.getNcQtyNc());

        parameters.put("headerDataSource", headerContents);
        parameters.put("supplierAddressDataSource", supplierAddressDataSource);
        parameters.put("ncIdentificationDataSource", ncIdentificationDataSource);
        parameters.put("ncProcessingDatesDataSource", ncProcessingDatesDataSource);
        parameters.put("ncCreatePredispDataSource", ncCreatePredispDataSource);
        parameters.put("ncDispositionDataSource", ncDispositionDataSource);
        //Multiple ncApprovalData
        parameters.put("ncApprovalsDataSource", ncApprovalDataSource);
        parameters.put("ncApprovalComments", approvalComments);
        parameters.put("ncApprovalAttachments", approvalAttachments);
        //
        parameters.put("ncCauseCaDataSource", ncCauseCaDataSource);
        parameters.put("ncClosureDataSource", ncClosureDataSource);
        parameters.put("ncActionHistoryDataSource", ncActionHistoryDataSource);
        parameters.put("ncTaskPlanDataSource", ncTaskPlanDataSource);

        parameters.put("nc5WhyPopUpDataSource", nc5WhyPopUpDataSource);

        AcIdsBum acIdsBum = accessConterolDAO.getAcIdsBumByLoginIdAndBusinessUnit(userInfo.getLoginId(), request.getBusinessUnit());
        String showPartCostAcIdsBum = acIdsBum != null ?  acIdsBum.getPrintPartCost() : "F";
        parameters.put("showPartStdCost", "T".equals(ncProcessReport.getShowPartCost()) && "T".equals(showPartCostAcIdsBum));
        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");
        parameters.put("identificationDataSegmentList", identificationDataSegmentList);
        parameters.put("showInvestigationText", ncProcessReport.getShowInvestigationText());
        
        if (!isNull(ncProcessReport.getIntroMtsn())) {
            String introText = memoService.getMemoText(session, new MemoRequestDTO("NC", "A", ncProcessReport.getIntroMtsn()), ncProcessReport.getBusinessUnit(), false).getMemoHtml();
            parameters.put("introText", StringHelper.filterMemoTextForPdf(introText));
        } else {
            parameters.put("introText", null);
        }
        
        if (!isNull(ncProcessReport.getPageHeaderMtsn())) {
            String headerText = memoService.getMemoText(session, new MemoRequestDTO("NC", "A", ncProcessReport.getPageHeaderMtsn()), ncProcessReport.getBusinessUnit(), false).getMemoHtml();
            parameters.put("headerText", StringHelper.filterMemoTextForPdf(headerText));
        } else {
            parameters.put("headerText", null);
        }
        
        if (!isNull(ncProcessReport.getPageFooterMtsn())) {
            String footerText = memoService.getMemoText(session, new MemoRequestDTO("NC", "A", ncProcessReport.getPageFooterMtsn()), ncProcessReport.getBusinessUnit(), false).getMemoHtml();
            parameters.put("footerText", StringHelper.filterMemoTextForPdf(footerText));
        } else {
            parameters.put("footerText", null);
        }
        if (!isNull(ncProcessReport.getCloseMtsn())) {
            String closingText = memoService.getMemoText(session, new MemoRequestDTO("NC", "A", ncProcessReport.getCloseMtsn()), ncProcessReport.getBusinessUnit(), false).getMemoHtml();
            parameters.put("closingText", StringHelper.filterMemoTextForPdf(closingText));
        } else {
            parameters.put("closingText", null);
        }
        if (request.isShowSqlQueryOnReport()) {
            parameters.put("sqlQuery", getSqlQueryForNcProcessReportFromUI(session, request.getNcsn(), request.getBusinessUnit()));
        }
        else {
            parameters.put("sqlQuery", null);
        }
        parameters.put("isNcOnHold", isNcOnHold);
        if (isNcOnHold) {
            String ncHeldDate = new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(ncHoldRel.getDateModified());
            String ncHoldInfoText = "NC on Hold. Hold by: " + ncHoldRel.getWhoModified() + " Date: " + ncHeldDate;
            parameters.put("ncHoldInfoText", ncHoldInfoText);
        }
        ncProcessReportTypeDataSource.add(ncProcessReport);
        JRBeanCollectionDataSource ncProcessReportTypeDataSourceForReport = new JRBeanCollectionDataSource(ncProcessReportTypeDataSource);
        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncProcessReportTypeDataSourceForReport);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdfCustomFont(jasperPrint, response, ncRecord.getNcnumber()+"_"+"NC_Process_Report.pdf", "Source Han Sans");
        return response;
    }

    public GVendor getGVendor(String supplier, String businessUnit) {

         GVendor gVendorFromParentBu = null;
         List<String> businessUnitList = new ArrayList<>(Arrays.asList(businessUnit));
         GBusinessUnit buDetail = businessUnitDAO.getGBusinessUnit(businessUnit);
         if(!isNullorEmpty(buDetail.getParentBu())) {
             businessUnitList.add(buDetail.getParentBu());
         }
         List<GVendor>  vendorList = gVendorDAO.getGVendorList(supplier, businessUnitList);

         if(vendorList != null) {
             for(GVendor vendor: vendorList) {
                 if(vendor.getBusinessUnit().equals(businessUnit)) {
                      return vendor;
                 } else if(!isNullorEmpty(buDetail.getParentBu()) && vendor.getBusinessUnit().equals(buDetail.getParentBu())) {
                     gVendorFromParentBu = vendor;
                 }
             }
         }

         return gVendorFromParentBu;
    }

    public boolean skipNcReport(NcKeyDataDTO request){
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        List<String> reportableStatusList = Arrays.asList( "CLS", "WCL", "WA", "WD");
        if(reportableStatusList.contains(ncRecord.getNcStatus()) && !nonconformanceDAO.getNcLineCountForTcReport(ncRecord.getNcsn(), ncRecord.getBusinessUnit(), request.getSerialNum(), request.getLotCode(), request.getDateCode(), request.getHeatCode())) {
            return true;
        } else {
            return false;
        }
    }
    
    public ReportResponseDTO generateNcReport(NcKeyDataDTO request, List<Long> attachmentList) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReportWithoutSetup" + File.separator + "ncProcessReport.jasper";
        response = this.fillJasperReport(compiledReportFilePath, request, attachmentList);
        return response;
    }
    
    public ReportResponseDTO fillJasperReport(String compiledReportFilePath, NcKeyDataDTO request, List<Long> attachmentList) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        List<String> reportableStatusList = Arrays.asList( "CLS", "WCL", "WA", "WD");
        if(ncRecord.getAttachGrpAppr() > 0) {
            attachmentList.add(ncRecord.getAttachGrpAppr());
        }
        String webAppContextPath = context.getRealPath("");
        String fileForLabels = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncProcessReport" + File.separator + "ncProcessReport.properties";
        Map<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);
        
        //NC Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        fillHeaderContents(headerContents, ncRecord, reportLabels);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
        
        //NC Identification Data
        ArrayList<LabelValuePairDTO> ncIdentificationData = new ArrayList<>();
        fillIdentificationData(ncIdentificationData, ncRecord, reportLabels);
        JRBeanCollectionDataSource ncIdentificationDataSource = new JRBeanCollectionDataSource(ncIdentificationData);
        
        //NC Create/Predisp data
        ArrayList<NcCreatePreDispReportDTO> ncPredispData = new ArrayList<>();
        fillCreatePreDispData(ncPredispData, ncRecord, reportLabels, attachmentList, reportableStatusList.contains(ncRecord.getNcStatus()) ? true : false);
        JRBeanCollectionDataSource ncCreatePredispDataSource = new JRBeanCollectionDataSource(ncPredispData);

        //NC Disposition data
        ArrayList<NcCreatePreDispReportDTO> ncDispositionData = new ArrayList<>();
        fillDispositionData(ncDispositionData, ncRecord, reportLabels, attachmentList);
        JRBeanCollectionDataSource ncDispositionDataSource = new JRBeanCollectionDataSource(ncDispositionData);
        
        //NC Cause/Corrective action data
        ArrayList<NcCreatePreDispReportDTO> ncCauseCa = new ArrayList<>();
        fillNcCauseCa(ncCauseCa, ncRecord, reportLabels, attachmentList, reportableStatusList.contains(ncRecord.getNcStatus()) ? true : false);
        JRBeanCollectionDataSource ncCauseCaDataSource = new JRBeanCollectionDataSource(ncCauseCa);
           
        //NC Approval Data        
        List<NcAppr> approvalRows = nonconformanceDAO.getNcApprovals(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        String approvalComments = (memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncRecord.getApprovalMtsn())? 0 : ncRecord.getApprovalMtsn()), ncRecord.getBusinessUnit()).getText());
        approvalComments = StringHelper.filterMemoTextForPdf(approvalComments);
        List<String> approvalAttachments = new ArrayList<>();
        fillApprovalData(approvalAttachments, ncRecord);
        JRBeanCollectionDataSource ncApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
        
        //NC Closure Data        
        ArrayList<NcCreatePreDispReportDTO> ncClosureData = new ArrayList<>();
        fillNcClosureData(ncClosureData, ncRecord, reportLabels, attachmentList, true);
        JRBeanCollectionDataSource ncClosureDataSource = new JRBeanCollectionDataSource(ncClosureData);
        
        //NC Action History Data        
        ArrayList<NcAging> ncHistoryData = new ArrayList<>();
        fillNcActionHistory(ncHistoryData, ncRecord);
        JRBeanCollectionDataSource ncActionHistoryDataSource = new JRBeanCollectionDataSource(ncHistoryData);
        
        //NC Task Plan Data        
        ArrayList<NcTaskPlanReportDTO> ncTaskPlanData = new ArrayList<>();
        fillTaskPlanData(ncTaskPlanData, ncRecord, new ArrayList<>(), null);
        JRBeanCollectionDataSource ncTaskPlanDataSource = new JRBeanCollectionDataSource(ncTaskPlanData);
        
        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("reportHeader", "Nonconformance Process Report");
        parameters.put("ncNumber", ncRecord.getNcnumber());
        parameters.put("revision", String.valueOf(ncRecord.getRevision()));
        parameters.put("assignedTo", ncRecord.getNcWhoResp());
//        parameters.put("assignedToName", "Niraj Patel");
        parameters.put("initiatedBy", ncRecord.getNcInspector());
//        parameters.put("initiatedByName", "Niraj Patel");
        parameters.put("status", getConvertedNcStatus(ncRecord.getNcStatus()));
        parameters.put("businessUnit", ncRecord.getBusinessUnit());
        parameters.put("ncQty", ncRecord.getNcQtyNc());

        parameters.put("headerDataSource", headerDataSource);
        parameters.put("ncIdentificationDataSource", ncIdentificationDataSource);
        parameters.put("ncCreatePredispDataSource", ncCreatePredispDataSource);
        parameters.put("ncDispositionDataSource", ncDispositionDataSource);
        //Multiple ncApprovalData
        parameters.put("ncApprovalsDataSource", ncApprovalDataSource);
        parameters.put("ncApprovalComments", approvalComments);
        parameters.put("ncApprovalAttachments", approvalAttachments);
        //
        parameters.put("ncCauseCaDataSource", ncCauseCaDataSource);
        parameters.put("ncClosureDataSource", ncClosureDataSource);
        parameters.put("ncActionHistoryDataSource", ncActionHistoryDataSource);
        parameters.put("ncTaskPlanDataSource", ncTaskPlanDataSource);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        reportService.exportToPdfCustomFont(jasperPrint, response, ncRecord.getNcnumber()+"_"+"NC Process Report.pdf", "Source Han Sans");
        
        return response;
    }

    private void fillCreatePreDispData(ArrayList<NcCreatePreDispReportDTO> createPreDispData, Nonconform ncRecord, Map<String,String> reportLabels, List<Long> attachmentList, boolean customerReportable) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        for(Ncline ncLine : nclines){
            if(customerReportable) {
                List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(ncLine.getNcsn(), ncLine.getBusinessUnit(), ncLine.getNcLetter(), "T");
                if(dispList.size() < 1) {
                    continue;
                }
            }
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLine, reportLabels, "discrepancy");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLine.getNcLetter());
            String descriptionText1 = StringHelper.filterMemoTextForPdf(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getNclineMtsn())? 0 : ncLine.getNclineMtsn()), ncLine.getBusinessUnit()).getText());
            String descriptionText2 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getInvestigationMtsn())? 0 : ncLine.getInvestigationMtsn()), ncLine.getBusinessUnit()).getText());
            letter.setDescriptionText1(utilService.removeImageTagFromHtml(descriptionText1));
            letter.setDescriptionText2(utilService.removeImageTagFromHtml(descriptionText2));
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(ncRecord.getNcsn(), ncLine.getNcLetter(), ncLine.getBusinessUnit(), true);
            
            //Create list for traceable items
            List<String> traceableItems = new ArrayList<>();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                traceableItems.add(searialItem.getSn());
            }
            letter.setTraceableItems(traceableItems);
            // attachments
            if(!isNull(ncLine.getAttachmentGrpInvestigation()) && (ncLine.getAttachmentGrpInvestigation() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrpInvestigation(), ncRecord.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLine.getAttachmentGrpInvestigation());

            }
            if(!isNull(ncLine.getAttachmentGrp()) && (ncLine.getAttachmentGrp() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrp(), ncRecord.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLine.getAttachmentGrp());
            }
            createPreDispData.add(letter);
        }
    }

    private void fillDispositionData(ArrayList<NcCreatePreDispReportDTO> dispositionData, Nonconform ncRecord, Map<String,String> reportLabels, List<Long> attachmentList) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineD ncLineD : nclinesD){
             if(!"T".equals(ncLineD.getCustomerReportable())){
                 continue;
             }
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLineD, reportLabels, "disposition");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLineD.getNcLetter());
            String descriptionText1 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getDispMtsn())? 0 : ncLineD.getDispMtsn()), ncLineD.getBusinessUnit()).getText());
            String descriptionText2 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getInvestigationMtsn())? 0 : ncLineD.getInvestigationMtsn()), ncLineD.getBusinessUnit()).getText());
            letter.setDescriptionText1(utilService.removeImageTagFromHtml(descriptionText1));
            letter.setDescriptionText2(utilService.removeImageTagFromHtml(descriptionText2));
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialDisp(ncRecord.getNcsn(), ncLineD.getNcLetter(), ncLineD.getBusinessUnit(), true, ncLineD.getLineNumber());
            
            //Create list for traceable items
            List<String> traceableItems = new ArrayList<>();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                traceableItems.add(searialItem.getSn());
            }
            letter.setTraceableItems(traceableItems);
            // attachments
            if(!isNull(ncLineD.getAttachmentGrpInvestigation()) && (ncLineD.getAttachmentGrpInvestigation() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrpInvestigation(), ncLineD.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLineD.getAttachmentGrpInvestigation());
            }
            if(!isNull(ncLineD.getAttachmentGrp()) && (ncLineD.getAttachmentGrp() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrp(), ncLineD.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLineD.getAttachmentGrp());
            }
            dispositionData.add(letter);
        }
    }

    private void fillNcCauseCa(ArrayList<NcCreatePreDispReportDTO> createPreDispData, Nonconform ncRecord, Map<String,String> reportLabels, List<Long> attachmentList, boolean customerReportable) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineC> nclinesCaCo = nonconformanceDAO.getNclinesCaCo(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineC ncLineC : nclinesCaCo){
             if(customerReportable) {
                 List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(ncLineC.getNcsn(), ncLineC.getBusinessUnit(), ncLineC.getNcLetter(), "T");
                 if(dispList.size() < 1) {
                     continue;
                 }
             }
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, ncLineC, reportLabels, "cca");
            letter.setLetterContents(letterContent1);
            letter.setLetter(ncLineC.getNcLetter());
            String descriptionText1 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineC.getCauseMtsn())? 0 : ncLineC.getCauseMtsn()), ncLineC.getBusinessUnit()).getText());
            String desciptionText2 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineC.getCorrectMtsn())? 0 : ncLineC.getCorrectMtsn()), ncLineC.getBusinessUnit()).getText());
            letter.setDescriptionText1(utilService.removeImageTagFromHtml(descriptionText1));
            letter.setDescriptionText2(utilService.removeImageTagFromHtml(desciptionText2));
            // attachments
            if(!isNull(ncLineC.getAttachGrpCause()) && (ncLineC.getAttachGrpCause() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLineC.getAttachGrpCause(), ncLineC.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLineC.getAttachGrpCause());
            }
            if(!isNull(ncLineC.getAttachGrpCa()) && (ncLineC.getAttachGrpCa() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLineC.getAttachGrpCa(), ncLineC.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLineC.getAttachGrpCa());
            }
            createPreDispData.add(letter);
        }
     }

     private void fillNcClosureData(ArrayList<NcCreatePreDispReportDTO> closureData, Nonconform ncRecord, Map<String,String> reportLabels, List<Long> attachmentList, boolean customerReportable) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         for(NclineCls nclineCls : nclinesCls){
             if(customerReportable) {
                 List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(nclineCls.getNcsn(), nclineCls.getBusinessUnit(), nclineCls.getNcLetter(), "T");
                 if(dispList.size() < 1) {
                     continue;
                 }
             }
            NcCreatePreDispReportDTO letter = new NcCreatePreDispReportDTO();
            ArrayList<LabelValuePairDTO> letterContent1 = new ArrayList<>();
            reportService.createLableValuePairForReport(letterContent1, nclineCls, reportLabels, "closure");
            letter.setLetterContents(letterContent1);
            letter.setLetter(nclineCls.getNcLetter());
            String descriptionText1 = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(nclineCls.getCloseMtsn())? 0 : nclineCls.getCloseMtsn()), nclineCls.getBusinessUnit()).getText());
            letter.setDescriptionText1(utilService.removeImageTagFromHtml(descriptionText1));
            //attachments
            if(!isNull(nclineCls.getAttachmentGrp()) && (nclineCls.getAttachmentGrp() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(nclineCls.getAttachmentGrp(), nclineCls.getBusinessUnit(), "A","NC"));
                attachmentList.add(nclineCls.getAttachmentGrp());
            }
            closureData.add(letter);
        }
    
    }

    
    private void fillHeaderContents(ArrayList<LabelValuePairDTO> headerContents, Nonconform ncRecord, Map<String,String> reportLabels) {//NOPMD
        //Manually add the pairs
        if(!isNullorEmpty(ncRecord.getNcnumber())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncNumber"), ncRecord.getNcnumber()));
    }
        if(!isNull(ncRecord.getRevision())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.revision"), String.valueOf(ncRecord.getRevision())));
        }
        if(!isNull(ncRecord.getNcQtyNc())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncQtyNc"), String.valueOf(ncRecord.getNcQtyNc())));
        }
        if(!isNullorEmpty(ncRecord.getNcStatus())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncStatus"), getConvertedNcStatus(ncRecord.getNcStatus())));
        }
        if(!isNullorEmpty(ncRecord.getNcnumber())){
            headerContents.add(new LabelValuePairDTO("barcode", ncRecord.getNcnumber()));
        }
        if(!isNullorEmpty(ncRecord.getNcWhoResp())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncWhoResp"), ncRecord.getNcWhoResp()));
        }
        if(!isNullorEmpty(ncRecord.getNcInspector())){
            headerContents.add(new LabelValuePairDTO(reportLabels.get("identification.ncInspector"), ncRecord.getNcInspector()));
        }        
    }
    
    private void fillIdentificationData(ArrayList<LabelValuePairDTO> identificationData, Nonconform ncRecord, Map<String,String> reportLabels) throws IllegalArgumentException, IllegalAccessException {//NOPMD
        reportService.createLableValuePairForReport(identificationData, ncRecord, reportLabels, "identification");
    }

    private List<NcAging> fillNcActionHistory(ArrayList<NcAging> response, Nonconform ncRecord) {//NOPMD
        response.addAll(nonconformanceDAO.getNcActionHistory(ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        return response;
    }
    
    private String formatDateToString(Date date) {
        if(date == null) {
            return "";
        }
        return new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(date);
    }

    private String formatDateToStringWithoutTime(Date date) {
        if(date == null) {
            return "";
        }
        return new SimpleDateFormat("MM/dd/yyyy").format(date);
    }
    
    private String formatObjectToString(Object obj) {
        if(obj == null) {
            return "";
        }
        return String.valueOf(obj);
    }
    
    private String getLoginIdFullName(String loginId) {
        if(loginId == null) {
            return "";
        }
        AcIds acIds = accessConterolDAO.getLoginId(loginId);
        if(acIds != null) {
            return formatObjectToString(acIds.getFirstname()) + " " + formatObjectToString(acIds.getLastname());
        }
        return "";
    }
    
    private String getDefectCodeDesc(String defect, List<String> buList) {
        if(defect == null) {
            return "";
        }
        GDefectCodes defectCode = defectCodesDAO.getDefectCode(defect, buList);
        if(defectCode != null) {
            return formatObjectToString(defectCode.getDefLongDesc());
        }
        return "";
    }
    
    private String getCauseCodeDesc(String cause, List<String> buList) {
        if(cause == null) {
            return "";
        }
        GCauseCodes causeCode = causeCodesDAO.getCauseCode(cause, buList);
        if(causeCode != null) {
            return formatObjectToString(causeCode.getCauseLongDesc());
        }
        return "";
    }
    
    private String getProcessCodeDesc(String code, List<String> buList) {
        if(code == null) {
            return "";
        }
        GProcessCodes codeDB = processCodesDAO.getProcess(code, buList);
        if(codeDB != null) {
            return formatObjectToString(codeDB.getProcessDesc());
        }
        return "";
    }
    
    private String getCaCodeDesc(String code, List<String> buList) {
        if(code == null) {
            return "";
        }
        GCaCode codeDB = correctiveActionDAO.getCorrectiveActionCode(code, buList);
        if(codeDB != null) {
            return formatObjectToString(codeDB.getCorrectLongDesc());
        }
        return "";
    }
    
    private String getDispositionCodeDesc(String code, List<String> buList) {
        if(code == null) {
            return "";
        }
        GDispCodes codeDB = dispositionCodesDAO.getDisposition(code, buList);
        if(codeDB != null) {
            return formatObjectToString(codeDB.getDisLongDesc());
        }
        return "";
    }
    
    private boolean shouldLoadCustomElement(CustomElementGetResponseDTO customElementResponse) {
        return !isNull(customElementResponse) && !isNull(customElementResponse.getElements()) && customElementResponse.getElements().size() > 0;
    }
    
    private void fillCreatePreDispDataFromUI(ArrayList<NcCreatePreDispPrintDTO> createPreDispData, Nonconform ncRecord, boolean printSubAssy,
                                             List<String> selectedLetters, boolean suppressAssy, List <Long> attachmentList, long ncTypePk,
                                             boolean customerReportable, NcType ncType, boolean shouldIncludePopup, Long requiredLine) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<Ncline> nclines = nonconformanceDAO.getNclines(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(ncRecord.getBusinessUnit());
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(ncTypePk, ncRecord.getNcTypeRev(), "NC",
                        "ncDiscrepancy", ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        List <DataSegmentForReportDTO> dataSegmentList = null;
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();

        List<String> fields = new ArrayList<>(Arrays.asList("causeCode", "disposition"));
        HashMap<String, Boolean> map = isFieldInDrawerView("ncDiscrepancy", ncType, ncRecord.getBusinessUnit(), fields);

        for(Ncline ncLine : nclines){
            if(selectedLetters != null && !selectedLetters.contains(ncLine.getNcLetter())) {
                continue;
            }
            if(customerReportable) {
                List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(ncLine.getNcsn(), ncLine.getBusinessUnit(), ncLine.getNcLetter(), "T");
                if(dispList.size() < 1) {
                    continue;
                }
            }
            NcCreatePreDispPrintDTO letter = new NcCreatePreDispPrintDTO();
            letter.setLetter(ncLine.getNcLetter());
            letter.setQuantity(formatObjectToString(ncLine.getLineQty()));
            letter.setLoginid(formatObjectToString(ncLine.getLoginid()));
            letter.setFullName(getLoginIdFullName(ncLine.getLoginid()));
            letter.setRevisedDate(formatDateToString(dateUtils.convertToBuTimeZone(ncLine.getNdate(), buTimeZoneId)));
            letter.setDefectCode(formatObjectToString(ncLine.getDefectCode()));
            letter.setDefectCodeDesc(getDefectCodeDesc(ncLine.getDefectCode(), buList));
            letter.setDefectQty(formatObjectToString(ncLine.getDefectQty()));
            letter.setDisposition(formatObjectToString(ncLine.getDisposition()));
            letter.setCauseCode(formatObjectToString(ncLine.getCauseCode()));
            if(map != null && map.containsKey("disposition") && !map.get("disposition")) {
                letter.setShowPreDisp(true);
            } else {
                letter.setShowPreDisp(false);
            }
            letter.setDispositionDesc(getDispositionCodeDesc(ncLine.getDisposition(), buList));
            if(map != null && map.containsKey("causeCode") && !map.get("causeCode")) {
                letter.setShowCauseCode(true);
            } else {
                letter.setShowCauseCode(false);
            }
            letter.setCauseCodeDesc(getCauseCodeDesc(ncLine.getCauseCode(), buList));
            letter.setProcessCode(formatObjectToString(ncLine.getProcessCode()));
            letter.setProcessCodeDesc(getProcessCodeDesc(ncLine.getProcessCode(), buList));
            letter.setRevision(formatObjectToString(ncLine.getRevision()));
            letter.setCanumber(formatObjectToString(ncLine.getCanumber()));
            letter.setDefectLocation(formatObjectToString(ncLine.getDefectLocation()));
            // After speaking with Jim modlink is not correct for these fields - RJS 
//            letter.setParentDocumentModule(ncLine.getModLinkFrom()); 
//            letter.setParentDocumentSN(ncLine.getModLinkSn().toString());
            
            if(printSubAssy) {
                SubassyComponentPartInfoDTO subAssyInfo = new SubassyComponentPartInfoDTO();
                subAssyInfo.setPartNumber(ncLine.getDispPn());
                if(subAssyInfo.getPartNumber() == null || subAssyInfo.getPartNumber().isEmpty()){
                   subAssyInfo.setPartNumber(null);
                }
                if(ncLine.getDispPn() != null) {
                    GItemMaster itemMaster = itemDAO.getItemMaster(ncLine.getDispPn(), buList);
                    if(itemMaster!= null) {
                        subAssyInfo.setPartDescription(itemMaster.getPartDesc());
                    }
                }
                subAssyInfo.setSerialNumber(ncLine.getDispPnSn());
                if(subAssyInfo.getSerialNumber() == null || subAssyInfo.getSerialNumber().isEmpty()){
                   subAssyInfo.setSerialNumber(null);
                }
                if(ncLine.getChildDocNcsn() != null && ncLine.getChildDocNcsn() > 0){
                    Nonconform childNc = nonconformanceDAO.getNonconformance(ncLine.getChildDocNcsn(),
                            ncRecord.getBusinessUnit());
                    if(childNc != null) {
                        subAssyInfo.setChildNcNumber(childNc.getNcnumber());
                        subAssyInfo.setStatus(childNc.getNcStatus());
                        subAssyInfo.setAssignedTo(childNc.getNcWhoResp() + "   " + getLoginIdFullName(childNc.getNcWhoResp()));
                    }
                }
                subAssyInfo.setReferenceDesignator(ncLine.getReferenceDesignator());
                if(subAssyInfo.getReferenceDesignator() == null || subAssyInfo.getReferenceDesignator().isEmpty()){
                   subAssyInfo.setReferenceDesignator(null);
                }
                List<SubassyComponentPartInfoDTO> subAssyList = new ArrayList<>();
                subAssyList.add(subAssyInfo);
                if(!(suppressAssy ||
                        (subAssyInfo.getPartNumber() == null
                        && subAssyInfo.getSerialNumber() == null 
                        && subAssyInfo.getChildNcNumber() == null
                        && subAssyInfo.getReferenceDesignator() == null))) {
                    letter.setSubassyInfo(subAssyList);
                }
            }
            
            letter.setDescriptionText1(StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getNclineMtsn())? 0 : ncLine.getNclineMtsn()), ncLine.getBusinessUnit()).getText()));
            letter.setDescriptionText2(StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLine.getInvestigationMtsn())? 0 : ncLine.getInvestigationMtsn()), ncLine.getBusinessUnit()).getText()));
            if(ncLine.getNclineMtsn() == null || ncLine.getNclineMtsn() == 0) {
                letter.setDescriptionText1(null);
            }
            if(ncLine.getInvestigationMtsn() == null || ncLine.getInvestigationMtsn() == 0) {
                letter.setDescriptionText2(null);
            }
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialMasterFromNcSerialCreate(ncRecord.getNcsn(), ncLine.getNcLetter(), ncLine.getBusinessUnit(), true);
            
            //Create list for traceable items
            StringBuilder traceableItems = new StringBuilder();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                if(traceableItems.length() > 0) {
                    traceableItems.append("  ");
                }
                if (!isNullorEmpty(searialItem.getSn())) {
                    traceableItems.append("S/N ");
                    traceableItems.append(searialItem.getSn());
                }
                if(!isNullorEmpty(searialItem.getLotCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Lot Code: ");
                    traceableItems.append(searialItem.getLotCode());
                }
                if(!isNullorEmpty(searialItem.getDateCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Date Code: ");
                    traceableItems.append(searialItem.getDateCode());
                }
                if(!isNullorEmpty(searialItem.getHeatCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Heat Code: ");
                    traceableItems.append(searialItem.getHeatCode());
                }
                traceableItems.append("<br/>"); 
            }
            if(traceableItems != null && traceableItems.length() > 0) {
                letter.setTraceableItems(traceableItems.toString());
            }
            // attachments
            if(!isNull(ncLine.getAttachmentGrpInvestigation()) && (ncLine.getAttachmentGrpInvestigation() > 0)){
                letter.setAttachmentNames1(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrpInvestigation(), ncRecord.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLine.getAttachmentGrpInvestigation());
            }
            if(!isNull(ncLine.getAttachmentGrp()) && (ncLine.getAttachmentGrp() > 0)){
                letter.setAttachmentNames2(reportService.getAttachmentFileNameList(ncLine.getAttachmentGrp(), ncRecord.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncLine.getAttachmentGrp());
            }
            if (shouldLoadCustomElement(customElementResponse)) {
                    customElementResponse = customDataCaptureService.getCustomElementsWithoutDrawerElements(customElementResponse, "ncDiscrepancy", "NCDrawerView", ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                    if(shouldLoadCustomElement(customElementResponse)) {
                    dataSegmentList = getDataSegmentFieldsList(customElementResponse, ncRecord.getNcsn(),
                            "ncDiscrepancy", ncLine.getNcLetter(), 0, ncRecord.getBusinessUnit(), attachmentList);
                    letter.setDataSegmentList(dataSegmentList);
                }
            }

            if(shouldIncludePopup) {
                letter.setPopupId(ncType.getTypePrePopup());
                if (ncType.getTypePrePopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue())) {
                    List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOS = nonconformanceService.getNcGenericPopup5DataForReport(new TipPopupRequestDTO(ncType.getTypePrePopup()
                            ,ncRecord.getNcsn(), ncLine.getNcLetter(), true, ncRecord.getBusinessUnit()));
                    if(!ListUtils.isListNullOrEmpty(ncGenericPop5ReportDTOS)) {
                        letter.setNcGenericPop5ReportDTOList(ncGenericPop5ReportDTOS);
                    }
                } else {
                    TipPopupRequestDTO tipPopupRequestDTO =  new TipPopupRequestDTO(ncType.getTypePrePopup()
                            ,ncRecord.getNcsn(), ncLine.getNcLetter(), true, ncRecord.getBusinessUnit());
                    if (isLineNumValidForDiscAndCaco(requiredLine)) {
                        tipPopupRequestDTO.setLineNumber(requiredLine);
                    }
                    TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);
                    addPopupDataToNcLetter(letter, popupData, ncType.getTypePrePopup());
                }
            }
            createPreDispData.add(letter);
        }
    }

    private boolean isLineNumValidForDiscAndCaco(Long lineNum) {
        return lineNum != -1 && lineNum != -2;
    }

    public boolean shouldPopupInfoIncludeInReport(boolean reportShouldPrint, Long PopupID) {
        return reportShouldPrint && !isNull(PopupID) && PopupID == EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue();
    }

    private void addPopupDataToNcLetter(NcCreatePreDispPrintDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue()) {
            letter.setNcPredispPopup2List(popupData.getNcPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_1.getValue()) {
            letter.setNcPredispPopup1List(popupData.getNcPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_4.getValue()) {
            letter.setNcPredispPopup4List(popupData.getNcPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_7.getValue()) {
            letter.setNcPredispPopup7List(popupData.getNcPredispPopup7List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_3.getValue()) {
            letter.setNcPredispPopup3List(popupData.getNcPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue()) {
            letter.setNcGenericPop6List(popupData.getNcGenericPop6List().size() == 0 ?
                    new ArrayList<>(Collections.singletonList(new NcGenericPop6())) : popupData.getNcGenericPop6List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue()) {
            letter.setNcGenPopup1List(getNcGenPop1DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue()) {
            updateReportDateAndRadioFields(popupData.getNcMarineLocationPopupList());
            letter.setNcMarineLocationPopupList(popupData.getNcMarineLocationPopupList());
            letter.setPopupId(popupId);
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            filterNcPredispPop9ListForSpecificScreen(popupData.getNcGenericPop10List(), true);
            letter.setNcPredispPop9List(popupData.getNcGenericPop10List());
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue()){
            letter.setNcGenericPop13List(popupData.getNcGenericPop13List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue()) {
            fillFieldsForNcCustPopup(popupData.getNcCustInterfacePopupList());
            letter.setNcCustInterfacePopupList(popupData.getNcCustInterfacePopupList());
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue()){
            letter.setNcCustInterfacePopup2List(this.getNcCustInterfacePopup2DataForReport(popupData));
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue()){
            letter.setNcWorkCenterPopupList(popupData.getNcWorkCenterPopupList());
            letter.setPopupId(popupId);
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_7.getValue()) {
            letter.setNcGenericPop7List(popupData.getNcGenericPop7List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue()) {
            letter.setNcFailureLevelPopupDTOList(popupData.getNcFailureLevelPopupDTOList());
        }
    }
    
     private void fillNcCauseCaFromUI(Session session, ArrayList<NcCauseCaPrintDTO> createPreDispData, Nonconform ncRecord,
                                      List<String> selectedLetters, boolean printIfNoData, List <Long> attachmentList,
                                      long ncTypePk, boolean customerReportable, boolean shouldIncludePopUpInfoInReport,
                                      NcType ncType, Long requiredLine) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineC> nclinesCaCo = nonconformanceDAO.getNclinesCaCo(session, ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(session, ncRecord.getBusinessUnit());
         CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                 new CustomElementGetRequestDTO(ncTypePk, ncRecord.getNcTypeRev(), "NC",
                         "ncCauseCorrectiveAction", ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
         List <DataSegmentForReportDTO> dataSegmentList = null;
         String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
         for (NclineC ncLineC : nclinesCaCo) {
            if(selectedLetters != null && !selectedLetters.contains(ncLineC.getNcLetter())) {
                continue;
            }

            if(customerReportable) {
                 List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(ncLineC.getNcsn(), ncLineC.getBusinessUnit(), ncLineC.getNcLetter(), "T");
                 if(dispList.size() < 1) {
                     continue;
                 }
             }
             NcCauseCaPrintDTO letter = new NcCauseCaPrintDTO();
             letter.setLetter(ncLineC.getNcLetter());
             letter.setLoginid(formatObjectToString(ncLineC.getLoginid()));
             letter.setFullName(getLoginIdFullName(ncLineC.getLoginid()));
             letter.setRevisedDate(formatDateToString(dateUtils.convertToBuTimeZone(ncLineC.getNdate(), buTimeZoneId)));
             letter.setCauseCode(formatObjectToString(ncLineC.getCaCode()));
             letter.setCauseCodeDesc(getCauseCodeDesc(ncLineC.getCaCode(), buList));
             letter.setCaCode(formatObjectToString(ncLineC.getCorrCode()));
             letter.setCaCodeDesc(getCaCodeDesc(ncLineC.getCorrCode(), buList));
             letter.setRevision(formatObjectToString(ncLineC.getRevision()));
             String descriptionText1 = StringHelper.filterMemoTextForPdf(
                     memoService.getMemoText(session, new MemoRequestDTO("NC", "A", isNull(ncLineC.getCauseMtsn()) ? 0 : ncLineC.getCauseMtsn()), ncLineC.getBusinessUnit(), false).getText());
             String descriptionText2 = StringHelper.filterMemoTextForPdf(
                     memoService.getMemoText(session, new MemoRequestDTO("NC", "A", isNull(ncLineC.getCorrectMtsn()) ? 0 : ncLineC.getCorrectMtsn()), ncLineC.getBusinessUnit(), false).getText());
             letter.setDescriptionText1(utilService.removeImageTagFromHtml(descriptionText1));
             letter.setDescriptionText2(utilService.removeImageTagFromHtml(descriptionText2));
             if(shouldIncludePopUpInfoInReport) {
                 letter.setIncludePopUpInformation(true);
                 letter.setPopupId(ncType.getTypeCaPopup());
                 if(ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue())) {
                     List<NcCaPopup> ncCaPopupList = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue()
                             , ncRecord.getNcsn(), ncLineC.getNcLetter(), true, ncLineC.getBusinessUnit())).getNcCaPopupList();
                     List<NcCaPopupPrintReportDTO> ncCaPopupPrintList = new ArrayList<>();
                     for (NcCaPopup ncCaPopup : ncCaPopupList) {
                         NcCaPopupPrintReportDTO ncCaPopupPrint = new NcCaPopupPrintReportDTO();
                         BeanUtils.copyProperties(ncCaPopup, ncCaPopupPrint, new String[]{"qaSupvrDate", "mfgPurchDate"});
                         ncCaPopupPrint.setMfgPurchDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncCaPopup.getMfgPurchDate(), buTimeZoneId)));
                         ncCaPopupPrint.setQaSupvrDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncCaPopup.getQaSupvrDate(), buTimeZoneId)));
                         ncCaPopupPrintList.add(ncCaPopupPrint);
                         letter.setNcCaPopupDataList(ncCaPopupPrintList);
                     }
                 } else if(ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue())) {
                     List<NcConclusionPopupReportDTO> ncConclusionPopupReportDTOList = this.fetchNcConclusionPopupRecordForReport(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), ncLineC.getNcLetter(), 0L);
                     if(!ListUtils.isListNullOrEmpty(ncConclusionPopupReportDTOList)) {
                         letter.setNcConclusionPopupList(ncConclusionPopupReportDTOList);
                     }
                 } else if (ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue())) {
                     List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOS = nonconformanceService.getNcGenericPopup5DataForReport(new TipPopupRequestDTO(ncType.getTypeCaPopup()
                             ,ncRecord.getNcsn(), ncLineC.getNcLetter(), true, ncRecord.getBusinessUnit()));
                     if(!ListUtils.isListNullOrEmpty(ncGenericPop5ReportDTOS)) {
                         letter.setNcGenericPop5ReportDTOList(ncGenericPop5ReportDTOS);
                     }
                 } else if(ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue())) {
                     TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeCaPopup()
                             ,ncRecord.getNcsn(), ncLineC.getNcLetter(), true, ncRecord.getBusinessUnit()));
                     addPopupDataToNcCauseCaLetter(letter, popupData, ncType.getTypeCaPopup());
                 } else if(!isNull(ncType.getTypeCaPopup()) && checkPopupId(ncType.getTypeCaPopup())) {
                     TipPopupRequestDTO tipPopupRequestDTO =  new TipPopupRequestDTO(
                             ncType.getTypeCaPopup(),
                             ncRecord.getNcsn(),
                             ncLineC.getNcLetter(),
                             true,
                             ncRecord.getBusinessUnit()
                     );
                     if (isLineNumValidForDiscAndCaco(requiredLine)) {
                         tipPopupRequestDTO.setLineNumber(requiredLine);
                     }
                     TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);
                     addPopupDataToNcCauseCaLetter(letter, popupData, ncType.getTypeCaPopup());
                 }else if(ncType.getTypeCaPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue())){
                     TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeCaPopup()
                             ,ncRecord.getNcsn(), ncLineC.getNcLetter(), true, ncRecord.getBusinessUnit()));
                     addPopupDataToNcCauseCaLetter(letter, popupData, ncType.getTypeCaPopup());
                 }
             }

             // attachments
             if (!isNull(ncLineC.getAttachGrpCause()) && (ncLineC.getAttachGrpCause() > 0)) {
                 letter.setAttachmentNames1(reportService.getAttachmentFileNameList(session, ncLineC.getAttachGrpCause(), ncLineC.getBusinessUnit(), "A", "NC"));
                 attachmentList.add(ncLineC.getAttachGrpCause());
             }
             if (!isNull(ncLineC.getAttachGrpCa()) && (ncLineC.getAttachGrpCa() > 0)) {
                 letter.setAttachmentNames2(reportService.getAttachmentFileNameList(session, ncLineC.getAttachGrpCa(), ncLineC.getBusinessUnit(), "A", "NC"));
                 attachmentList.add(ncLineC.getAttachGrpCa());
             }
             if (shouldLoadCustomElement(customElementResponse)) {
                 customElementResponse = customDataCaptureService.getCustomElementsWithoutDrawerElements(customElementResponse, "ncCauseCorrectiveAction", "adminDrawerView", ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                 if(shouldLoadCustomElement(customElementResponse)) {
                 dataSegmentList = getDataSegmentFieldsList(customElementResponse, ncRecord.getNcsn(),
                         "ncCauseCorrectiveAction", ncLineC.getNcLetter(), 0, ncRecord.getBusinessUnit(), attachmentList);
                 letter.setDataSegmentList(dataSegmentList);
             }
             }
             createPreDispData.add(letter);
         }
        if(printIfNoData && createPreDispData.isEmpty()) {
            NcCauseCaPrintDTO letter = new NcCauseCaPrintDTO();
            letter.setLetter("");
            createPreDispData.add(letter);
        }
     }
    public boolean checkPopupId(Long popupID) {
        List<Long> popupIdList = List.of(
                EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue(),
		        EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue(),
		        EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_7.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue()
        );
        return popupIdList.contains(popupID);
    }

    private void addPopupDataToNcCauseCaLetter(NcCauseCaPrintDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue()) {
            letter.setNcGenericPop6List(popupData.getNcGenericPop6List().size() == 0 ?
                    new ArrayList<>(Collections.singletonList(new NcGenericPop6())) : popupData.getNcGenericPop6List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue()) {
            letter.setNcGenPopup1List(getNcGenPop1DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue()) {
            updateReportDateAndRadioFields(popupData.getNcMarineLocationPopupList());
            letter.setNcMarineLocationPopupList(popupData.getNcMarineLocationPopupList());
            letter.setPopupId(popupId);
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue()){
            letter.setNcGenericPop13List(popupData.getNcGenericPop13List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue()) {
            fillFieldsForNcCustPopup(popupData.getNcCustInterfacePopupList());
            letter.setNcCustInterfacePopupList(popupData.getNcCustInterfacePopupList());
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue()){
            letter.setNcCustInterfacePopup2List(this.getNcCustInterfacePopup2DataForReport(popupData));
        }
    }

    private void fillFieldsForNcCustPopup(List<NcCustInterfacePopup> ncCustInterfacePopupList) {
        for(NcCustInterfacePopup ncCustInterfacePopup:ncCustInterfacePopupList) {
            populateDropdownDesc(ncCustInterfacePopup);
            ncCustInterfacePopup.setLineAndLetter(ncCustInterfacePopup.getNcLetter()+ncCustInterfacePopup.getLineNumber());
            Date dateModified = dateUtils.convertToBuTimeZone(ncCustInterfacePopup.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
            ncCustInterfacePopup.setDateModifiedForReport(new SimpleDateFormat("MM/dd/yyyy hh:mm aa").format(dateModified));
        }
    }

    private void populateDropdownDesc(NcCustInterfacePopup ncCustInterfacePopup) {
        GDllCodes endCategory = gDllCodesDAO.getGDllCodesByCodeId(ncCustInterfacePopup.getBusinessUnit(), 34L, ncCustInterfacePopup.getEndCategory());
        GDllCodes classCode = gDllCodesDAO.getGDllCodesByCodeId(ncCustInterfacePopup.getBusinessUnit(), 35L, ncCustInterfacePopup.getClassCode());
        GDllCodes defectClassCode = gDllCodesDAO.getGDllCodesByCodeId(ncCustInterfacePopup.getBusinessUnit(), 36L, ncCustInterfacePopup.getDefectClassCode());
        ncCustInterfacePopup.setEndCategoryDesc(!isNull(endCategory) ? endCategory.getCodeDesc() : null);
        ncCustInterfacePopup.setClassCodeDesc(!isNull(classCode) ? classCode.getCodeDesc() : null);
        ncCustInterfacePopup.setDefectClassCodeDesc(!isNull(defectClassCode) ? defectClassCode.getCodeDesc() : null);
    }

     
     private void fillApprovalData(List<String> attachments, Nonconform ncRecord) throws SQLException{ //NOPMD
         //attachments
        if(!isNull(ncRecord.getAttachGrpAppr())  && (ncRecord.getAttachGrpAppr() > 0)){
            attachments.addAll(reportService.getAttachmentFileNameList(ncRecord.getAttachGrpAppr(), ncRecord.getBusinessUnit(), "A","NC"));
        }
     }
     
     private void fillDispositionDataFromUI(ArrayList<NcDispositionReportDTO> dispositionData, Nonconform ncRecord, boolean printSubAssy,
                                            List<String> selectedLetters, boolean printIfNoData, boolean suppressAssy,
                                            List<Long> attachmentList, long ncTypePk, boolean customerReportable,
                                            boolean includePopup, NcType ncType, Long requiredLine) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
         List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
         List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(ncRecord.getBusinessUnit());
         CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                 new CustomElementGetRequestDTO(ncTypePk, ncRecord.getNcTypeRev(), "NC",
                         "ncDisposition", ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
         List <DataSegmentForReportDTO> dataSegmentList = null;
         String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();

         List<String> fields = new ArrayList<>(Arrays.asList("causeCode", "disposition"));
         HashMap<String, Boolean> map = isFieldInDrawerView("ncDisposition", ncType, ncRecord.getBusinessUnit(), fields);

         for(NclineD ncLineD : nclinesD){
            if((selectedLetters != null && !selectedLetters.contains(ncLineD.getNcLetter())) || (customerReportable && !"T".equals(ncLineD.getCustomerReportable()))) {
                continue;
            }
            NcDispositionReportDTO letter = new NcDispositionReportDTO();
            String dispLetter = ncLineD.getNcLetter() + Long.toString(ncLineD.getLineNumber());
            letter.setLetter(dispLetter);
            letter.setQuantity(ncLineD.getLineQty());
            letter.setDateRev(dateUtils.convertToBuTimeZone(ncLineD.getNdate(), buTimeZoneId));
            letter.setCauseCode(ncLineD.getCauseCode());
            letter.setDispositionCode(ncLineD.getDisposition());
            if(map != null && map.containsKey("causeCode")&& !map.get("causeCode")) {
                letter.setShowCauseCode(true);
            } else {
                letter.setShowCauseCode(false);
            }
            if(map != null && map.containsKey("disposition") && !map.get("disposition")) {
                letter.setShowDisp(true);
            } else {
                letter.setShowDisp(false);
            }
            letter.setDispositionDesc(getDispositionCodeDesc(ncLineD.getDisposition(), buList));
            letter.setCauseCodeDesc(getCauseCodeDesc(ncLineD.getCauseCode(), buList));
            letter.setRevisedBy(ncLineD.getLoginid()+"  "+getLoginIdFullName(ncLineD.getLoginid()));
            letter.setRouteCode(ncLineD.getRouteCode());
            letter.setDetailTaskPlan(ncLineD.getDetailTaskPlanReq());
            letter.setSubTierSupplier(ncLineD.getSubtierSupplier());
            letter.setRevision(ncLineD.getRevision());
            letter.setCostOfQuality(ncLineD.getCostOfQuality());
            letter.setDispInst(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getDispMtsn())? 0 : ncLineD.getDispMtsn()), ncLineD.getBusinessUnit()).getText().equals("") ? null
                    : memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getDispMtsn())? 0 : ncLineD.getDispMtsn()), ncLineD.getBusinessUnit()).getText());
            String filteredDisInstText = utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(letter.getDispInst()));
            letter.setDispInst(removeTrailingBrTagsFromText(filteredDisInstText));
            letter.setInvestigation(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getInvestigationMtsn())? 0 : ncLineD.getInvestigationMtsn()), ncLineD.getBusinessUnit()).getText().equals("") ? null :
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncLineD.getInvestigationMtsn())? 0 : ncLineD.getInvestigationMtsn()), ncLineD.getBusinessUnit()).getText());
            letter.setInvestigation(utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(letter.getInvestigation())));
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialDisp(ncRecord.getNcsn(), ncLineD.getNcLetter(), ncLineD.getBusinessUnit(), true, ncLineD.getLineNumber());
            //Create list for traceable items
//            String traceableItems = "";
            StringBuilder traceableItems = new StringBuilder();
            for(NcSerialMaster searialItem : ncSerialMasterList){
//                traceableItems += searialItem.getSn()+"  ";
                if (!isNullorEmpty(searialItem.getSn())) {
                    traceableItems.append("S/N ");
                    traceableItems.append(searialItem.getSn());
                }
                if (!isNullorEmpty(searialItem.getLotCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Lot Code: ");
                    traceableItems.append(searialItem.getLotCode());
                }
                if (!isNullorEmpty(searialItem.getDateCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Date Code: ");
                    traceableItems.append(searialItem.getDateCode());
                }
                if (!isNullorEmpty(searialItem.getHeatCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Heat Code: ");
                    traceableItems.append(searialItem.getHeatCode());
                }
                traceableItems.append("<br/>");
            }
            if(traceableItems != null && traceableItems.length() > 0) {
                 letter.setTraceableItemsAlloc(traceableItems.toString());
            }
//            letter.setTraceableItemsAlloc(isNullorEmpty(traceableItems) ?  null : traceableItems.toString());
            // attachments
            String attachments = "";
            if(!isNull(ncLineD.getAttachmentGrpInvestigation()) && (ncLineD.getAttachmentGrpInvestigation() > 0)){
                List<String> attachmentNames = reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrpInvestigation(), ncLineD.getBusinessUnit(), "A","NC");
                for(String attachment : attachmentNames) {
                    attachments += attachment + "\n";
                }
                attachmentList.add(ncLineD.getAttachmentGrpInvestigation());
            }
            letter.setInvestigationAttachment(isNullorEmpty(attachments) ? null : attachments);
            attachments = "";
            if(!isNull(ncLineD.getAttachmentGrp()) && (ncLineD.getAttachmentGrp() > 0)){
                List<String> attachmentNames = reportService.getAttachmentFileNameList(ncLineD.getAttachmentGrp(), ncLineD.getBusinessUnit(), "A","NC");
                for(String attachment : attachmentNames) {
                    attachments += attachment + "\n";
                }
                attachmentList.add(ncLineD.getAttachmentGrp());
            }
            letter.setAttachment(isNullorEmpty(attachments) ? null : attachments);
            if(printSubAssy) {
                SubassyComponentPartInfoDTO subAssyInfo = new SubassyComponentPartInfoDTO();
                subAssyInfo.setPartNumber(ncLineD.getDispPn());
                if(subAssyInfo.getPartNumber() == null || subAssyInfo.getPartNumber().isEmpty()){
                   subAssyInfo.setPartNumber(null);
                }
                if(ncLineD.getDispPn() != null) {
                    
                    GItemMaster itemMaster = itemDAO.getItemMaster(ncLineD.getDispPn(), buList);
                    if(itemMaster!= null) {
                        subAssyInfo.setPartDescription(itemMaster.getPartDesc());
                    }
                }
                subAssyInfo.setSerialNumber(ncLineD.getDispPnSn());
                if(subAssyInfo.getSerialNumber() == null || subAssyInfo.getSerialNumber().isEmpty()){
                   subAssyInfo.setSerialNumber(null);
                }
                if(ncLineD.getChildDocNcsn() != null && ncLineD.getChildDocNcsn() > 0){
                    Nonconform childNc = nonconformanceDAO.getNonconformance(ncLineD.getChildDocNcsn(),
                            ncRecord.getBusinessUnit());
                    if(childNc != null) {
                        subAssyInfo.setChildNcNumber(childNc.getNcnumber());
                        subAssyInfo.setStatus(childNc.getNcStatus());
                        subAssyInfo.setAssignedTo(childNc.getNcWhoResp() + "   " + getLoginIdFullName(childNc.getNcWhoResp()));
                    }
                }
                subAssyInfo.setReferenceDesignator(ncLineD.getReferenceDesignator());
                if(subAssyInfo.getReferenceDesignator() == null || subAssyInfo.getReferenceDesignator().isEmpty()){
                   subAssyInfo.setReferenceDesignator(null);
                }
                List<SubassyComponentPartInfoDTO> subAssyList = new ArrayList<>();
                subAssyList.add(subAssyInfo);
                if(!(suppressAssy ||
                        (subAssyInfo.getPartNumber() == null
                        && subAssyInfo.getSerialNumber() == null 
                        && subAssyInfo.getChildNcNumber() == null
                        && subAssyInfo.getReferenceDesignator() == null))) {
                    letter.setNcSubAssayList(subAssyList);
                }
            }
             if (shouldLoadCustomElement(customElementResponse)) {
                 customElementResponse = customDataCaptureService.getCustomElementsWithoutDrawerElements(customElementResponse, "ncDisposition", "NCDrawerView", ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                 if(shouldLoadCustomElement(customElementResponse)) {
                 dataSegmentList = getDataSegmentFieldsList(customElementResponse, ncRecord.getNcsn(),
                             "ncDisposition", ncLineD.getNcLetter(), 0, ncRecord.getBusinessUnit(), attachmentList);
                 letter.setDataSegmentList(dataSegmentList);
             }
             }
             boolean reportShouldPrint = includePopup && "T".equals(ncType.getPrintDisPop());

             if(reportShouldPrint && validateDisPopupId(ncType.getTypeDisPopup())) {
                 List<NcDisPopup> ncDisPopupList = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(
                         ncType.getTypeDisPopup(),
                         ncRecord.getNcsn(),
                         ncLineD.getNcLetter(),
                         true,
                         ncLineD.getLineNumber(),
                         ncLineD.getBusinessUnit()
                         )).getNcDisPopupList();
                 List<NcDisPopupPrintReportDTO> ncDisPopupPrintList = new ArrayList<>();
                 for (NcDisPopup ncDisPopup : ncDisPopupList) {
                     NcDisPopupPrintReportDTO ncDisPopupPrint = new NcDisPopupPrintReportDTO();
                     ncDisPopup.setLetterAndLine(letter.getLetter());
                     BeanUtils.copyProperties(ncDisPopup, ncDisPopupPrint);
                     ncDisPopupPrintList.add(ncDisPopupPrint);
                     letter.setNcDisPopupDataList(ncDisPopupPrintList);
                 }
                 if (ncDisPopupList != null && ncDisPopupList.size() == 0) {
                     NcDisPopupPrintReportDTO ncDisPopupPrint = new NcDisPopupPrintReportDTO();
                     ncDisPopupPrintList.add(ncDisPopupPrint);
                     letter.setNcDisPopupDataList(ncDisPopupPrintList);
                 }
                 letter.setPopupId(ncType.getTypeDisPopup());
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue())) {
                 letter.setIncludePopUpInformation(true);
                 letter.setPopupId(ncType.getTypeDisPopup());
                 List<NcConclusionPopupReportDTO> ncConclusionPopupReportDTOList = this.fetchNcConclusionPopupRecordForReport(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), ncLineD.getNcLetter(), ncLineD.getLineNumber());
                 if(!ListUtils.isListNullOrEmpty(ncConclusionPopupReportDTOList)) {
                     letter.setNcConclusionPopupList(ncConclusionPopupReportDTOList);
                 }
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue())) {
                 letter.setIncludePopUpInformation(true);
                 letter.setPopupId(ncType.getTypeDisPopup());
                 List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOS = nonconformanceService.getNcGenericPopup5DataForReport(new TipPopupRequestDTO(ncType.getTypeDisPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncLineD.getLineNumber(), ncRecord.getBusinessUnit()));
                 if(!ListUtils.isListNullOrEmpty(ncGenericPop5ReportDTOS)) {
                     letter.setNcGenericPop5ReportDTOList(ncGenericPop5ReportDTOS);
                 }
             }

             if(includePopup && ((ncType.getTypeDisPopup() != null && ncType.getTypeDisPopup() == 67) || (ncType.getTypeClsPopup() != null && ncType.getTypeClsPopup() == 67))) {
                 NcCostPopup ncCostPopupData = ncTracePopupDAO.getNcCostPopupData(ncLineD.getNcsn(), ncLineD.getNcLetter(), ncLineD.getLineNumber(), ncLineD.getBusinessUnit());
                 if (ncCostPopupData != null) {
                     //Set NC Cost Popup data
                     letter.setShopTime(ncCostPopupData.getShopTime());
                     letter.setEngMfg(ncCostPopupData.getEngMfg());
                     letter.setEngQe(ncCostPopupData.getEngQe());
                     letter.setEngDesign(ncCostPopupData.getEngDesign());
                     letter.setQaQcOpenRinr(ncCostPopupData.getQaQcOpenRinr());
                     letter.setQaQcCloseRinr(ncCostPopupData.getQaQcCloseRinr());
                     letter.setQaQcInsp(ncCostPopupData.getQaQcInsp());
                     letter.setQaQcVendorQa(ncCostPopupData.getQaQcVendorQa());
                     letter.setShipRecTime(ncCostPopupData.getShipRecTime());
                     letter.setPurchTime(ncCostPopupData.getPurchTime());
                     letter.setAccountingTime(ncCostPopupData.getAccountingTime());
                     letter.setScrapRejectUnitCost(ncCostPopupData.getScrapRejectUnitCost());
                     letter.setScrapRejectTotalUnits(ncCostPopupData.getScrapRejectTotalUnits());
                     letter.setScrapRejectDisp(ncCostPopupData.getScrapRejectDisp());
                     letter.setScrapRejectTotalCost(ncCostPopupData.getScrapRejectTotalCost());
                     letter.setOtherMaterialCost(ncCostPopupData.getOtherMaterialCost());
                 }
                 letter.setIncludePopUpInformation(true);
             }

             if(reportShouldPrint && ncType.getTypeDisPopup() != null && checkPopupId(ncType.getTypeDisPopup())) {
                 TipPopupRequestDTO tipPopupRequestDTO =  new TipPopupRequestDTO(
                         ncType.getTypeDisPopup(),
                         ncRecord.getNcsn(),
                         ncLineD.getNcLetter(),
                         true,
                         ncRecord.getBusinessUnit()
                 );
                 if (validateLineNumber(requiredLine)) {
                     tipPopupRequestDTO.setLineNumber(ncLineD.getLineNumber());
                 }
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);
                 addPopupDataToNcDispositionLetter(letter, popupData, ncType.getTypeDisPopup());
             }

             if(includePopup && "T".equals(ncType.getPrintPurPop()) && ncType.getTypePurchPopup() != null){
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypePurchPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncLineD.getLineNumber(), ncLineD.getBusinessUnit()));
                 addPurPopupDataNcDispositionLetter(letter, popupData, ncType.getTypePurchPopup());
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue())) {
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeDisPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncRecord.getBusinessUnit()));
                 addPopupDataToNcDispositionLetter(letter, popupData, ncType.getTypeDisPopup());
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue())){
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeDisPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncRecord.getBusinessUnit()));
                 addPopupDataToNcDispositionLetter(letter, popupData, ncType.getTypeDisPopup());
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue())) {
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeDisPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncRecord.getBusinessUnit()));
                 addPopupDataToNcDispositionLetter(letter, popupData, ncType.getTypeDisPopup());
             }

             if(reportShouldPrint && ncType.getTypeDisPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue())) {
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypeDisPopup()
                         ,ncRecord.getNcsn(), ncLineD.getNcLetter(), true, ncRecord.getBusinessUnit()));
                 addPopupDataToNcDispositionLetter(letter, popupData, ncType.getTypeDisPopup());
             }

//            letter.setNcSubAssayList(null);
            dispositionData.add(letter);
        }
        if(printIfNoData && dispositionData.isEmpty()) {
            NcDispositionReportDTO letter = new NcDispositionReportDTO();
            letter.setLetter("");
            if(!suppressAssy) {
                SubassyComponentPartInfoDTO subAssyInfo = new SubassyComponentPartInfoDTO();
                List<SubassyComponentPartInfoDTO> subAssyList = new ArrayList<>();
                subAssyList.add(subAssyInfo);
                letter.setNcSubAssayList(subAssyList);
            }
            dispositionData.add(letter);
        }
    }

    private boolean validateLineNumber(Long lineNum) {
        return lineNum != -1;
    }

    public void updateReportDateAndRadioFields(List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        HashMap<String, String> propertyMap = buildPropertyMap();
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (NcMarineLocationPopup ncMarineLocationPopup: ncMarineLocationPopupList) {
            ncMarineLocationPopup.setAftForwardFrameValForReport(propertyMap.get(ncMarineLocationPopup.getAftForwardFrame()));
            ncMarineLocationPopup.setAboveBelowDeckLevelValForReport(propertyMap.get(ncMarineLocationPopup.getAboveBelowDeckLevel()));
            ncMarineLocationPopup.setPortCentStarbFrameValForReport(propertyMap.get(ncMarineLocationPopup.getPortCentStarbFrame()));
            ncMarineLocationPopup.setDateModifiedForReport(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncMarineLocationPopup.getDateModified(), buTimeZoneId)));
        }
    }

    public  List<NcMarineLocationPopup> populateMarineLocationPopupReportData(Long popupId, Long ncsn, long lineNumber, String ncLetter, String businessUnit) {
        HashMap<String, String> propertyMap = buildPropertyMap();
        List<NcMarineLocationPopup> ncMarineLocationPopupList = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(popupId
                , ncsn, ncLetter, true, lineNumber, businessUnit)).getNcMarineLocationPopupList();
        for (NcMarineLocationPopup ncMarineLocationPopup: ncMarineLocationPopupList) {
            ncMarineLocationPopup.setAftForwardFrameValForReport(propertyMap.get(ncMarineLocationPopup.getAftForwardFrame()));
            ncMarineLocationPopup.setAboveBelowDeckLevelValForReport(propertyMap.get(ncMarineLocationPopup.getAboveBelowDeckLevel()));
            ncMarineLocationPopup.setPortCentStarbFrameValForReport(propertyMap.get(ncMarineLocationPopup.getPortCentStarbFrame()));
        }
        pupulateMarineLocationCommentForReport(ncMarineLocationPopupList);
        return ncMarineLocationPopupList;
    }
    public HashMap<String, String> buildPropertyMap() {
        HashMap<String, String> valueMap = new HashMap<>();
        valueMap.put("A", "Above");
        valueMap.put("B", "Below");
        valueMap.put("P", "Port");
        valueMap.put("C", "CL");
        valueMap.put("S", "Stbd");
        valueMap.put("T", "Aft");
        valueMap.put("@", "@");
        valueMap.put("F", "Fwd");
        valueMap.put("N", "N/A");
        return valueMap;
    }

    public void pupulateMarineLocationCommentForReport( List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        for (NcMarineLocationPopup ncMarineLocationPopup :ncMarineLocationPopupList) {
            if (ncMarineLocationPopup.getLocationCommentMtsn() != null && ncMarineLocationPopup.getLocationCommentMtsn() > 0) {
                MemoRequestDTO memoRequestDTO = new MemoRequestDTO("NC", "A", ncMarineLocationPopup.getLocationCommentMtsn(), ncMarineLocationPopup.getBusinessUnit());
                String commentText = StringHelper.filterMemoTextForPdf(memoService.getMemoText(memoRequestDTO, ncMarineLocationPopup.getBusinessUnit()).getText());
                ncMarineLocationPopup.setCommentsText(utilService.removeImageTagFromHtml(commentText));
            }
        }
    }

    private void addPopupDataToNcDispositionLetter(NcDispositionReportDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue()) {
            letter.setNcGenericPop6List(popupData.getNcGenericPop6List().size() == 0 ?
                    new ArrayList<>(Collections.singletonList(new NcGenericPop6())) : popupData.getNcGenericPop6List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue()) {
            letter.setNcGenPopup1List(getNcGenPop1DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue()) {
            updateReportDateAndRadioFields(popupData.getNcMarineLocationPopupList());
            letter.setNcMarineLocationPopupList(popupData.getNcMarineLocationPopupList());
            letter.setPopupId(popupId);
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            filterNcPredispPop9ListForSpecificScreen(popupData.getNcGenericPop10List(), false);
            letter.setNcPredispPop9List(popupData.getNcGenericPop10List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_7.getValue()) {
            NcGenericPop7 ncGenericPop7 = popupData.getNcGenericPop7List().get(0);
            GDllCodes siteCode = gDllCodesDAO.getGDllCodesByCodeId(ncGenericPop7.getBusinessUnit(), 7L, ncGenericPop7.getSiteCode());
            GDllCodes inspectionCode = gDllCodesDAO.getGDllCodesByCodeId(ncGenericPop7.getBusinessUnit(), 8L, ncGenericPop7.getInspectionCode());
            popupData.getNcGenericPop7List().get(0).setSiteCodeDesc(!isNull(siteCode) ? siteCode.getCodeDesc() : null);
            popupData.getNcGenericPop7List().get(0).setInspectionCodeDesc(!isNull(inspectionCode) ? inspectionCode.getCodeDesc() : null);
            letter.setNcGenericPop7List(popupData.getNcGenericPop7List());
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue()){
            letter.setNcGenericPop13List(popupData.getNcGenericPop13List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue()) {
            fillFieldsForNcCustPopup(popupData.getNcCustInterfacePopupList());
            letter.setNcCustInterfacePopupList(popupData.getNcCustInterfacePopupList());
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue()) {
            letter.setPopupId(popupId);
            letter.setNcCustInterfacePopup2List(this.getNcCustInterfacePopup2DataForReport(popupData));
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue()) {
            letter.setNcWorkCenterPopupList(popupData.getNcWorkCenterPopupList());
            letter.setPopupId(popupId);
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue()) {
            letter.setPopupId(popupId);
            letter.setNcFailureLevelPopupDTOList(popupData.getNcFailureLevelPopupDTOList());
        } else if( popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue()) {
            letter.setNcPdPopupList(popupData.getNcPdPopupList());
        }
    }

    public boolean validateDisPopupId(Long popupId) {
        return popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_1.getValue() || popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_2.getValue() ||
                popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue() || popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_4.getValue();
    }

    HashMap<String, Boolean> isFieldInDrawerView(String screenName, NcType ncType, String businessUnit, List<String> fields) {
        HashMap<String, Boolean> map = new HashMap<>();
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(screenName, ncType.getTypeCode(),
                ncType.getTypeRev(), businessUnit);
        if (layoutObject != null) {
            LayoutViewDTO view = layoutObject.getLayoutViewByName("NCDrawerView");
            fields.forEach(field -> {
                boolean item = view.getLayoutItemByKeyVal("id",field) == null ? false : true;
                map.put(field, item);
            });
        }
        return map;
    }
    
    private void fillNcClosureDataFromUI(ArrayList<NcClosureReportDTO> closureData, Nonconform ncRecord, List<String> selectedLetters,
                                         boolean printIfNoData, List<Long> attachmentList, long ncTypePk, boolean customerReportable,
                                         boolean isIncludePopUpInformation, NcType ncType, boolean printPopUpInformation, Long requiredLine) throws IllegalArgumentException, IllegalAccessException, SQLException {//NOPMD
        List<NclineD> nclinesD = nonconformanceDAO.getNclinesD(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        List<NclineCls> nclinesCls = nonconformanceDAO.getNclinesCls(ncRecord.getNcsn(), ncRecord.getBusinessUnit());
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(ncTypePk, ncRecord.getNcTypeRev(), "NC",
                        "ncClosure", ncRecord.getNcsn(), ncRecord.getBusinessUnit()));
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        List <DataSegmentForReportDTO> dataSegmentList = null;
         for(NclineCls nclineCls : nclinesCls){
            if(selectedLetters != null && !selectedLetters.contains(nclineCls.getNcLetter())) {
                continue;
            }
             if(customerReportable) {
                 List<NclineD> dispList = nonconformanceDAO.getNclineDReportable(nclineCls.getNcsn(), nclineCls.getBusinessUnit(), nclineCls.getNcLetter(), "T");
                 if(dispList.size() < 1) {
                     continue;
                 }
             }
            NcClosureReportDTO letter = new NcClosureReportDTO();
            String closureLetter = nclineCls.getNcLetter() + Long.toString(nclineCls.getLineNumber());
            letter.setLetter(closureLetter);
            letter.setPhyQuantity(nclineCls.getPhysicalQty());
             if (nclinesD != null && nclinesCls != null && !nclinesCls.isEmpty() && !nclinesD.isEmpty() && (nclinesCls.size() == nclinesD.size())) {
                 for (int i = 0; i < nclinesD.size(); i++) {
                     nclinesCls.get(i).setLineQty(nclinesD.get(i).getLineQty());
                 }
             }
             letter.setQuantity(nclineCls.getLineQty());
            letter.setDateRev(dateUtils.convertToBuTimeZone(nclineCls.getNdate(), buTimeZoneId));
            letter.setRevision(nclineCls.getRevision());
            letter.setRevisedBy(nclineCls.getLoginid() + "  "+getLoginIdFullName(nclineCls.getLoginid()));
            letter.setClosCom(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(nclineCls.getCloseMtsn())? 0 : nclineCls.getCloseMtsn()), nclineCls.getBusinessUnit()).getText().equals("") ? null
                    : memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(nclineCls.getCloseMtsn())? 0 : nclineCls.getCloseMtsn()), nclineCls.getBusinessUnit()).getText());
            letter.setClosCom(utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(letter.getClosCom())));
            //attachments
            if(!isNull(nclineCls.getAttachmentGrp()) && (nclineCls.getAttachmentGrp() > 0)){
                
                List<String> attachments = reportService.getAttachmentFileNameList(nclineCls.getAttachmentGrp(), nclineCls.getBusinessUnit(), "A","NC");
                String closureAttachments = "";
                for(String attachment : attachments) {
                    closureAttachments += attachment + "  ";
                }
                letter.setAttachment(isNullorEmpty(closureAttachments) ? null: closureAttachments);
                attachmentList.add(nclineCls.getAttachmentGrp());
            }
            List<NcSerialMaster> ncSerialMasterList  = nonconformanceDAO.getNcSerialCreateFromNcSerialCls(ncRecord.getNcsn(), nclineCls.getNcLetter(), nclineCls.getBusinessUnit(), true, nclineCls.getLineNumber());
            //Create list for traceable items
            StringBuilder traceableItems = new StringBuilder();
            for(NcSerialMaster searialItem : ncSerialMasterList){
                if (!isNullorEmpty(searialItem.getSn())) {
                    traceableItems.append("S/N ");
                    traceableItems.append(searialItem.getSn());
                }
                if (!isNullorEmpty(searialItem.getLotCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Lot Code: ");
                    traceableItems.append(searialItem.getLotCode());
                }
                if (!isNullorEmpty(searialItem.getDateCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Date Code: ");
                    traceableItems.append(searialItem.getDateCode());
                }
                if (!isNullorEmpty(searialItem.getHeatCode())) {
                    traceableItems.append("&nbsp");
                    traceableItems.append(" Heat Code: ");
                    traceableItems.append(searialItem.getHeatCode());
                }
                traceableItems.append("<br/>");
            }
            if (traceableItems != null && traceableItems.length() > 0) {
                letter.setTraceableItemsAlloc(traceableItems.toString());
            }
             if (shouldLoadCustomElement(customElementResponse)) {
                 customElementResponse = customDataCaptureService.getCustomElementsWithoutDrawerElements(customElementResponse, "ncClosure", "NCDrawerView", ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                 if (shouldLoadCustomElement(customElementResponse)) {
                     dataSegmentList = getDataSegmentFieldsList(customElementResponse, ncRecord.getNcsn(),
                             "ncClosure", nclineCls.getNcLetter(), 0, ncRecord.getBusinessUnit(), attachmentList);
                     letter.setDataSegmentList(dataSegmentList);
                 }
             }
             if (shouldPopupInfoIncludeInReport(isIncludePopUpInformation && "T".equals(ncType.getPrintClsPop()), ncType.getTypeClsPopup())) {
                 letter.setNcMarineLocationPopupList(populateMarineLocationPopupReportData(ncType.getTypeDisPopup(),
                         ncRecord.getNcsn(), nclineCls.getLineNumber(), nclineCls.getNcLetter(), nclineCls.getBusinessUnit()));
                 letter.setPopupId(ncType.getTypeDisPopup());
             }

             if(isIncludePopUpInformation  && "T".equals(ncType.getPrintClsPop())) {
                 letter.setIncludePopUpInformation(true);
                 letter.setPopupId(ncType.getTypeClsPopup());

                 if(ncType.getTypeClsPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue())) {
                     List<NcConclusionPopupReportDTO> ncConclusionPopupReportDTOList = this.fetchNcConclusionPopupRecordForReport(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), nclineCls.getNcLetter(), nclineCls.getLineNumber());
                     if(!ListUtils.isListNullOrEmpty(ncConclusionPopupReportDTOList)) {
                         letter.setNcConclusionPopupList(ncConclusionPopupReportDTOList);
                     }
                 } else if (ncType.getTypeClsPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue())) {
                     List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOS = nonconformanceService.getNcGenericPopup5DataForReport(new TipPopupRequestDTO(ncType.getTypeClsPopup()
                             ,ncRecord.getNcsn(), nclineCls.getNcLetter(), true, ncRecord.getBusinessUnit()));
                     if(!ListUtils.isListNullOrEmpty(ncGenericPop5ReportDTOS)) {
                         letter.setNcGenericPop5ReportDTOList(ncGenericPop5ReportDTOS);
                     }
                 } else {
                     TipPopupRequestDTO tipPopupRequestDTO = new TipPopupRequestDTO(
                             ncType.getTypeClsPopup(),
                             ncRecord.getNcsn(),
                             nclineCls.getNcLetter(),
                             true,
                             ncRecord.getBusinessUnit()
                     );
                     if (validateLineNumber(requiredLine)) {
                        tipPopupRequestDTO.setLineNumber(nclineCls.getLineNumber());
                     }
                     TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);
                     addPopupDataToNcClosureLetter(letter, popupData, ncType.getTypeClsPopup());
                 }
             }

             if (isIncludePopUpInformation  && ncType.getTypeClsPopup().equals(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue())) {
                 List<NcClsPopup> ncClsPopupList = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue()
                         ,ncRecord.getNcsn(), nclineCls.getNcLetter(), true, nclineCls.getLineNumber(), nclineCls.getBusinessUnit())).getNcConcProdPemitPopupList();
                 List<NcConProdPopupPrintReportDTO> ncConProdPopupPrintReportList = new ArrayList<>();
                 for (NcClsPopup ncClsPopup : ncClsPopupList) {
                     NcConProdPopupPrintReportDTO ncConProdPopupPrint = new NcConProdPopupPrintReportDTO();
                     ncConProdPopupPrint.setInsp(ncClsPopup.getInsp());
                     ncConProdPopupPrint.setInspDate(formatDateToString(dateUtils.convertToBuTimeZone(ncClsPopup.getInspDate(), buTimeZoneId)));
                     ncConProdPopupPrint.setNcLetterAndLineNumber(ncClsPopup.getNcLetterAndLineNumber());
                     ncConProdPopupPrintReportList.add(ncConProdPopupPrint);
                 }
                 if(ListUtils.isListNullOrEmpty(ncConProdPopupPrintReportList)) {
                     ncConProdPopupPrintReportList.add(new NcConProdPopupPrintReportDTO());
                 }
                 letter.setNcConProdPopupDataList(ncConProdPopupPrintReportList);
                 letter.setPopupId(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue());
             }
             if(printPopUpInformation && "T".equals(ncType.getPrintPurPop()) && ncType.getTypePurchPopup() != null){
                 TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(new TipPopupRequestDTO(ncType.getTypePurchPopup()
                         ,ncRecord.getNcsn(), nclineCls.getNcLetter(), true, nclineCls.getLineNumber(), nclineCls.getBusinessUnit()));
                 addPurPopupDataNcClosureLetter(letter, popupData, ncType.getTypePurchPopup());
             }
            closureData.add(letter);
        }
        if(printIfNoData && closureData.isEmpty()) {
            NcClosureReportDTO letter = new NcClosureReportDTO();
            letter.setLetter("");
            closureData.add(letter);
        }
    
    }

    private void addPurPopupDataNcDispositionLetter(NcDispositionReportDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue()){
            List<NcPdPopup> ncPdPopupList = popupData.getNcPdPopupList();
            if(!ListUtils.isListNullOrEmpty(ncPdPopupList)){
                ncPdPopupList.stream().map(ncPdPopup -> {
                    ncPdPopup.setLetterAndLine(ncPdPopup.getNcLetter()+ncPdPopup.getLineNumber());
                    return ncPdPopup;
                }).collect(Collectors.toList());
            }
            letter.setNcPdPopupList(ncPdPopupList);
        }
    }

    private void addPurPopupDataNcClosureLetter(NcClosureReportDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue()){
            List<NcPdPopup> ncPdPopupList = popupData.getNcPdPopupList();
            if(!ListUtils.isListNullOrEmpty(ncPdPopupList)){
                ncPdPopupList.stream().map(ncPdPopup -> {
                    ncPdPopup.setLetterAndLine(ncPdPopup.getNcLetter()+ncPdPopup.getLineNumber());
                    return ncPdPopup;
                }).collect(Collectors.toList());
            }
            letter.setNcPdPopups(ncPdPopupList);
        }
    }



    private void addPopupDataToNcClosureLetter(NcClosureReportDTO letter, TipPopupRequestResponseDTO popupData, long popupId) {
        if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue()) {
            letter.setNcGenericPop6List(popupData.getNcGenericPop6List().size() == 0 ?
                    new ArrayList<>(Collections.singletonList(new NcGenericPop6())) : popupData.getNcGenericPop6List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue()) {
            letter.setNcGenPopup1List(getNcGenPop1DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue()) {
            updateReportDateAndRadioFields(popupData.getNcMarineLocationPopupList());
            letter.setNcMarineLocationPopupList(popupData.getNcMarineLocationPopupList());
            letter.setPopupId(popupId);
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            filterNcPredispPop9ListForSpecificScreen(popupData.getNcGenericPop10List(), false);
            letter.setNcPredispPop9List(popupData.getNcGenericPop10List());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP_1.getValue()) {
            letter.setNcClsPopup1List(getNcClsPop1DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue()) {
            fillFieldsForNcCustPopup(popupData.getNcCustInterfacePopupList());
            letter.setNcCustInterfacePopupList(popupData.getNcCustInterfacePopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue()) {
            letter.setNcCustInterfacePopup2List(this.getNcCustInterfacePopup2DataForReport(popupData));
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue()){
            letter.setNcWorkCenterPopupList(popupData.getNcWorkCenterPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue()){
            letter.setNcPdPopups(popupData.getNcPdPopupList());
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue()){
            if (popupData.getNcDisPopupList().size() == 0) {
                letter.setNcDisPopupDataList(new ArrayList<>(Collections.singletonList(new NcDisPopup())));
            } else {
                letter.setNcDisPopupDataList(popupData.getNcDisPopupList());
            }
        }
    }

    void filterNcPredispPop9ListForSpecificScreen(List<NcGenericPop10> ncGenericPop10List, boolean isFromDiscrepancy) {
        for (Iterator<NcGenericPop10> iterator = ncGenericPop10List.iterator(); iterator.hasNext(); ) {
            NcGenericPop10 ncGenericPop10 = iterator.next();
            if ((isFromDiscrepancy && ncGenericPop10.getLineNumber() > 0) || (!isFromDiscrepancy && ncGenericPop10.getLineNumber() == 0)) {
                iterator.remove();
            }
        }
    }

    boolean addLineNumberToTipPopupRequestDTO(long popupId) {
        if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            return true;
        } else if (popupId == EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP_1.getValue()) {
            return true;
        } else {
            return false;
        }
    }
    
    private void fillTaskPlanDataFromUI(ArrayList<NcTaskPlanReportDTO> response, Nonconform ncRecord, List<Long> attachmentList) throws SQLException {  //NOPMD
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), null, null);
        for(NcTaskPlan ncTaskPlan : ncTaskPlansFromDb){
            NcTaskPlanReportDTO row = new NcTaskPlanReportDTO();
            BeanUtils.copyProperties(ncTaskPlan, row);
            row.setTaskPlanText(memoService.getMemoText(new MemoRequestDTO("NC", "A",isNull(ncTaskPlan.getTaskPlanMtsn())? 0 : ncTaskPlan.getTaskPlanMtsn()), ncRecord.getBusinessUnit()).getText());
            row.setResultsText(memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncTaskPlan.getResultMtsn())? 0 : ncTaskPlan.getResultMtsn()), ncRecord.getBusinessUnit()).getText());
            // attachments
            if(!isNull(ncTaskPlan.getAttachGrpResult()) && (ncTaskPlan.getAttachGrpResult() > 0)){
                row.setResultsAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpResult(), ncTaskPlan.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncTaskPlan.getAttachGrpResult());
            }
            if(!isNull(ncTaskPlan.getAttachGrpTaskPlan()) && (ncTaskPlan.getAttachGrpTaskPlan() > 0)){
                row.setInstructionAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpTaskPlan(), ncTaskPlan.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncTaskPlan.getAttachGrpTaskPlan());
            }
            //row.setInstructionAttachmentsNames(attachments);
            //row.setResultsAttachmentsNames(attachments);
            response.add(row);
        }
    }
    
    private void fillTaskPlanData(ArrayList<NcTaskPlanReportDTO> response, Nonconform ncRecord, List<Long> attachmentList, List<String> selectedLetters) throws SQLException {  //NOPMD
        List<NcTaskPlan> ncTaskPlansFromDb = nonconformanceTaskDAO.getNcTaskPlansFromDb(ncRecord.getBusinessUnit(), ncRecord.getNcsn(), null, null);
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        Collections.sort(ncTaskPlansFromDb, new Comparator() {
            @Override
            public int compare(Object arg0, Object arg1) {
                NcTaskPlan ncTaskPlan1 = (NcTaskPlan)arg0;
                NcTaskPlan ncTaskPlan2 = (NcTaskPlan)arg1;
                
                int result = ncTaskPlan1.getBusinessUnit().compareTo(ncTaskPlan2.getBusinessUnit());
                if(result == 0) {
                    result = Long.compare(ncTaskPlan1.getNcsn(), ncTaskPlan2.getNcsn());
                }
                if(result == 0) {
                    result = ncTaskPlan1.getNcLetter().compareTo(ncTaskPlan2.getNcLetter());
                }
                if(result == 0) {
                     result = Long.compare(ncTaskPlan1.getLineNumber(), ncTaskPlan2.getLineNumber());
                }
                if(result == 0) {
                     result = ncTaskPlan1.getTaskSequence().compareTo(ncTaskPlan2.getTaskSequence());
                }
                return result;
            }
        });
        for(NcTaskPlan ncTaskPlan : ncTaskPlansFromDb){
            if(selectedLetters != null && !selectedLetters.contains(ncTaskPlan.getNcLetter())) {
                continue;
            }
            NcTaskPlanReportDTO row = new NcTaskPlanReportDTO();
            BeanUtils.copyProperties(ncTaskPlan, row);
            row.setLineNumber(ncTaskPlan.getLineNumber());
            String taskPlanText = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A",isNull(ncTaskPlan.getTaskPlanMtsn())? 0 : ncTaskPlan.getTaskPlanMtsn()), ncRecord.getBusinessUnit()).getText());
            String resultText = StringHelper.filterMemoTextForPdf(
                    memoService.getMemoText(new MemoRequestDTO("NC", "A", isNull(ncTaskPlan.getResultMtsn())? 0 : ncTaskPlan.getResultMtsn()), ncRecord.getBusinessUnit()).getText());
            row.setTaskPlanText(utilService.removeImageTagFromHtml(taskPlanText));
            row.setResultsText(utilService.removeImageTagFromHtml(resultText));
            row.setDateCompleted(dateUtils.convertToBuTimeZone(row.getDateCompleted(), buTimeZoneId));
            row.setDateInspected(dateUtils.convertToBuTimeZone(row.getDateInspected(), buTimeZoneId));
            // attachments1
            if(!isNull(ncTaskPlan.getAttachGrpResult()) && (ncTaskPlan.getAttachGrpResult() > 0)){
                row.setResultsAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpResult(), ncTaskPlan.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncTaskPlan.getAttachGrpResult());
            }
            if(!isNull(ncTaskPlan.getAttachGrpTaskPlan()) && (ncTaskPlan.getAttachGrpTaskPlan() > 0)){
                row.setInstructionAttachmentsNames(reportService.getAttachmentFileNameList(ncTaskPlan.getAttachGrpTaskPlan(), ncTaskPlan.getBusinessUnit(), "A","NC"));
                attachmentList.add(ncTaskPlan.getAttachGrpTaskPlan());
            }
            //row.setInstructionAttachmentsNames(attachments);
            //row.setResultsAttachmentsNames(attachments);
            response.add(row);
        }
    }
    
    public ReportResponseDTO generateDailyActivityReport(NCDailyActivityLogRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncDailyActivityLog" + File.separator + "ncDailyActivityLog.jasper";
        response = this.fillDailyActivityReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO generateNcToChRelationReport(NCToCHRelationRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncToChRelation" + File.separator + "ncToChRelation.jasper";
        response = this.fillNcToChRelationReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO generateAgingReport(NcAgingRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");

        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncAging" + File.separator + "ncAging.jasper";
        response = this.fillAging(compiledReportFilePath, request);

        return response;
    }
    
    public ReportResponseDTO fillAging(String compiledReportFilePath, NcAgingRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        
        Map<String, String> groupMap = getNcAgingGroupBy(request.getGroupBy());
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<NcagingGroupDTO> ncAgingGroupData = nonconformanceDAO.getNcAging(request, businessUnits, groupMap, activeBySiteCode);
        JRBeanCollectionDataSource ncAgingGroupDataSource = new JRBeanCollectionDataSource(ncAgingGroupData);
        
        Map parameters = new HashMap();

        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("M/d/yyyy");
        
        parameters.put("dateRange", simpleDateFormat.format(request.getDateCreatedFrom()) + " to "
                + simpleDateFormat.format(request.getDateCreatedTo()));
        parameters.put("groupByName", groupMap.get("groupHeader"));
        parameters.put("reportHeader", "NC Aging");
        parameters.put("ncAgingGroupDataSource", ncAgingGroupDataSource);
        if(request.isShowSqlQuery()) {
            parameters.put("sqlString", nonconformanceDAO.getNcAgingSql(request, businessUnits, groupMap, activeBySiteCode));
            parameters.put("hasSqlString", true);            
        }else{
             parameters.put("hasSqlString", false); 
        }
        
        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,  new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        
        if(request.isIsReportTypePDF()){
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC Aging.pdf", "Source Han Sans");
        }else{
            reportService.exportToExcel(jasperPrint, response, "NC Aging.pdf");
        }
        
        return response;
    }
    
        private Map<String,String> getNcAgingGroupBy(String groupBy){
        Map<String,String> map = new HashMap<>();
        switch(groupBy){
            case "department":
                map.put("joinNc", "nc.NC_DEPT_RESP");
                map.put("groupTable", "G_DEPARTMENTS");
                map.put("joinGroup", "DEPT_NUMBER");
                map.put("groupDesc", "DEPT_NAME");
                map.put("groupHeader", "Department");
                break;
            case "factoryCode":
                map.put("joinNc", "nc.NC_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("groupHeader", "Factory Code");
                break;
            case "ncType":
                map.put("joinNc", "nc.NC_TYPE");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "NC Type");
                break;
            case "dateOfAction":
                map.put("joinNc", "aging.ACTION_DATE");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "Date of Action");
                break;
            case "noGrouping":
                map.put("joinNc", "aging.BEFORE_STAT");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "No Grouping");
                break;
            default:
                break;
        }
        
        return map;
    }

    public ReportResponseDTO generateWorkOrderSpecificRouterReport(WorkOrderSpecificRouterRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncWorkOrderSpecificRouter" + File.separator + "ncWorkOrderSpecificRouter.jasper";
        response = this.fillWorkOrderSpecificRouterReport(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillDailyActivityReport(String compiledReportFilePath, NCDailyActivityLogRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
         
        //NC Daily Activity Data      
        ArrayList<NcActivityLog> ncActivityLogData = new ArrayList<>();
        fillNcDailyActivity(ncActivityLogData, request);
        JRBeanCollectionDataSource ncDailyActivityDataSource = new JRBeanCollectionDataSource(ncActivityLogData);
         
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC Daily Activity Log");
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String fromDateString = df.format(request.getDateFrom());
        String toDateString = df.format(request.getDateTo());
        parameters.put("dateRange", fromDateString + " TO " + toDateString);
               
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncDailyActivityDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdfCustomFont(jasperPrint, response, "NC Daily Log.pdf", "Source Han Sans");
        
        return response;
    }
    
    public ReportResponseDTO fillNcToChRelationReport(String compiledReportFilePath, NCToCHRelationRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<NcToChRelationDTO> ncToChRelationDto = nonconformanceDAO.ncToChRelationList(request, activeBySiteCode);
        
        JRBeanCollectionDataSource ncDailyActivityDataSource = new JRBeanCollectionDataSource(ncToChRelationDto);
        String sqlString = nonconformanceDAO.getNcToChRelationListSql(request, activeBySiteCode);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC to CH Relation");
        if(request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncDailyActivityDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if(request.isIsReportTypePDF()){
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC to CH Relation.pdf", "Source Han Sans");
        }else{
            reportService.exportToExcel(jasperPrint, response, "NC to CH Relation.pdf");
        }
        return response;
    }
    public ReportResponseDTO fillWorkOrderSpecificRouterReport(String compiledReportFilePath, WorkOrderSpecificRouterRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {        
        
        List<WorkOrderSpecificRouterDTO> workOrderSpecificRouterDto = nonconformanceDAO.workOrderSpecificRouterList(request);
        JRBeanCollectionDataSource ncDailyActivityDataSource = new JRBeanCollectionDataSource(workOrderSpecificRouterDto);
        String sqlString = nonconformanceDAO.getWorkOrderSpecificRouterListSql(request);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Work Order Specific Router");
        parameters.put("stepRelation","Operation Step Relation");
        parameters.put("workOrder","Work Order");
        parameters.put("partNumber","Part Number");
        parameters.put("partRevision","Part Revision");
        parameters.put("stepOrder","Step Order");
        parameters.put("stepOrderDesc","Step Order Description");
        parameters.put("operationCode","Operation Code");
        parameters.put("operationDesc","Operation Description");
        parameters.put("query","Query");
        if(request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncDailyActivityDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if(request.isIsReportTypePDF()){
            reportService.exportToPdfCustomFont(jasperPrint, response, "Work_Order_Specific_Router.pdf", "Source Han Sans");
        }else{
            reportService.exportToExcel(jasperPrint, response, "Work_Order_Specific_Router.pdf");
        }
        return response;
    }

    private void fillNcDailyActivity(ArrayList<NcActivityLog> ncActivityLogData, NCDailyActivityLogRequestDTO request) {//NOPMD

        //Get Date Range Array
        List<Date> dateRange = new ArrayList<>();
        Date fromDateMinusOne = dateUtils.addDay(request.getDateFrom(), -1);
        dateRange = getDaysBetweenDates(fromDateMinusOne, request.getDateTo());

        // Remove Time from toDate
        Date date = removeTimeFromDate(request.getDateTo());

        //Add one day to get data till 11:59pm.
        Date oneDayplus = dateUtils.addDay(date, 1);

        //Get NCData Over To Date
        List<Nonconform> NcListOverToDate = nonconformanceDAO.getOpenNcOverToDate(request, oneDayplus);

        for (Date selctedDate : dateRange) {
            Date onlyDate = removeTimeFromDate(selctedDate);

            //Add one day to get data till 11:59pm.
            Date baseDate = dateUtils.addDay(onlyDate, 1);
            NcActivityLog ncActivityLogObj = new NcActivityLog();
            int qtyCreated = 0;
            int qtyClosed = 0;
            int currentlyOpen = 0;
            int over30DaysOpen = 0;
            int over90DaysOpen = 0;
            int over120DaysOpen = 0;
            int over180DaysOpen = 0;
            int over365DaysOpen = 0;

            for (Nonconform nonconform : NcListOverToDate) {
                //check Created Qty
                Date ncDateCreat = removeTimeFromDate(nonconform.getNcDateCreat());
                if (ncDateCreat.compareTo(baseDate) == 0) {
                    qtyCreated++;
                }

                //check Closed Qty
                if (!isNull(nonconform.getNcDateCls())) {
                    Date ncDateCls = removeTimeFromDate(nonconform.getNcDateCls());
                    if (baseDate.compareTo(ncDateCls) == 0) {
                        qtyClosed++;
                    }
                }

                //boolean for open till BaseDate Nc
                boolean hasOpenQty = (nonconform.getNcDateCls() == null || (!isNull(nonconform.getNcDateCls()) && removeTimeFromDate(nonconform.getNcDateCls()).compareTo(baseDate) > 0)) && (removeTimeFromDate(nonconform.getNcDateCreat()).compareTo(baseDate) < 0);

                //Check Open Qty
                if (hasOpenQty) {
                    currentlyOpen++;
                }

                //check Over 30 Days
                Date dateBefore30Days = dateUtils.addDay(baseDate, -30);
                if (hasOpenQty && nonconform.getNcDateCreat().compareTo(dateBefore30Days) < 0) {
                    over30DaysOpen++;
                }

                //check Over 90 Days
                Date dateBefore90Days = dateUtils.addDay(baseDate, -90);
                if (hasOpenQty && nonconform.getNcDateCreat().compareTo(dateBefore90Days) < 0) {
                    over90DaysOpen++;
                }

                //check Over 120 Days
                Date dateBefore120Days = dateUtils.addDay(baseDate, -120);
                if (hasOpenQty && nonconform.getNcDateCreat().compareTo(dateBefore120Days) < 0) {
                    over120DaysOpen++;
                }

                //check Over 180 Days
                Date dateBefore180Days = dateUtils.addDay(baseDate, -180);
                if (hasOpenQty && nonconform.getNcDateCreat().compareTo(dateBefore180Days) < 0) {
                    over180DaysOpen++;
                }

                //check Over 365 Days
                Date dateBefore365Days = dateUtils.addDay(baseDate, -365);
                if (hasOpenQty && nonconform.getNcDateCreat().compareTo(dateBefore365Days) < 0) {
                    over365DaysOpen++;
                }

            }

            ncActivityLogObj.setQtyNcCreate(Long.valueOf(qtyCreated));
            ncActivityLogObj.setQtyNcClosed(Long.valueOf(qtyClosed));
            ncActivityLogObj.setQtyNcOpen(Long.valueOf(currentlyOpen));
            ncActivityLogObj.setQtyNcOpen30(Long.valueOf(over30DaysOpen));
            ncActivityLogObj.setQtyNcOpen90(Long.valueOf(over90DaysOpen));
            ncActivityLogObj.setQtyNcOpen120(Long.valueOf(over120DaysOpen));
            ncActivityLogObj.setQtyNcOpen180(Long.valueOf(over180DaysOpen));
            ncActivityLogObj.setQtyNcOpen365(Long.valueOf(over365DaysOpen));
            ncActivityLogObj.setActivityDate(baseDate);
            ncActivityLogData.add(ncActivityLogObj);
        }
    }

    public static List<Date> getDaysBetweenDates(Date startdate, Date enddate) {
        List<Date> dates = new ArrayList<Date>();
        Calendar calendar = new GregorianCalendar();
        calendar.setTime(startdate);

        while (calendar.getTime().before(enddate)) {
            Date result = calendar.getTime();
            dates.add(result);
            calendar.add(Calendar.DATE, 1);
        }
        return dates;
    }

    public static Date removeTimeFromDate(Date date) {

        // Get Calendar object set to the date and time of the given Date object
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);

        // Set time fields to zero
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);

        // Put it back in the Date object
        return date = cal.getTime();
    }

    public ReportResponseDTO generateParetoReport(NcParetoRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = "";
        if(request.getParetoOption().equals("N")){
           if("C".equals(request.getReportStyle())){
                compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncPareto" + File.separator + "ncParetoChart.jasper";
           }
           else{
                compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncPareto" + File.separator + "ncPareto.jasper";
           }
           response = this.fillParetoNcCount(compiledReportFilePath, request); 
        } else {
            if("C".equals(request.getReportStyle())){
                compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncPareto" + File.separator + "ncParetoChart2.jasper";
            }
            else{
                compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncPareto" + File.separator + "ncParetoCount.jasper";
            }
            response = this.fillParetoCount(compiledReportFilePath, request);
        }
        
        return response;
    }

    public List<List<NcParetoDTO>> partitionNcParetoList(List<NcParetoDTO> ncParetoData) {
        List<NcParetoDTO> filteredList = new ArrayList<>();
        NcParetoDTO tempNcParetoDTO = null;
        // collect records containing null or empty string in headerValue2
        for(NcParetoDTO record: ncParetoData) {
            if(isNull(record.getHeaderValue2()) || "".equals(record.getHeaderValue2())) {
                if(tempNcParetoDTO == null) {
                    tempNcParetoDTO = record;
                    tempNcParetoDTO.setHeaderValue2("<BLANK>");
                } else {
                    tempNcParetoDTO.setHeaderValue1(tempNcParetoDTO.getHeaderValue1() + record.getHeaderValue1());
                }
            } else {
                filteredList.add(record);
            }
        }
        if(tempNcParetoDTO != null) {
            int index;
            for (index = 0; index < filteredList.size(); index++) {
                if (tempNcParetoDTO.getHeaderValue1() >= filteredList.get(index).getHeaderValue1()) {
                    break;
                }
            }
            filteredList.add(index, tempNcParetoDTO);
        }

        int partitionSize = 20;
        List<List<NcParetoDTO>> partitionedLists = new ArrayList<>();
        for (int iterator = 0; iterator < filteredList.size(); iterator += partitionSize) {
            partitionedLists.add(new ArrayList<>(filteredList.subList(iterator, Math.min(iterator + partitionSize, filteredList.size()))));
        }

        if(partitionedLists.get(partitionedLists.size() - 1).size() < partitionSize) {
            while(partitionedLists.get(partitionedLists.size() - 1).size() < partitionSize) {
                partitionedLists.get(partitionedLists.size() - 1).add(new NcParetoDTO(0L, " ".repeat(20 - partitionedLists.get(partitionedLists.size() - 1).size()), "", new ArrayList<>()));
            }
        }

        return partitionedLists;
    }

    // 28-11-2023 -> This function is used to add space padding to the part number whose length is less than the threshold value (15)
    public List<NcParetoDTO> addSpacePaddingToPartNumber(List<NcParetoDTO> ncParetoDTOList) {
        for(NcParetoDTO dto : ncParetoDTOList) {
            if (!"".equals(dto.getHeaderValue2()) && dto.getHeaderValue2().charAt(0) != ' ' && dto.getHeaderValue2().length() < 15) {
                dto.setHeaderValue2(" ".repeat(15 - dto.getHeaderValue2().length()) + dto.getHeaderValue2());
            }
        }
        return ncParetoDTOList;
    }

    public JasperPrint createNcParetoCountJasperReport(String compiledReportFilePath, List<NcParetoDTO> ncParetoData, String dateRange, Map<String, String> groupMap, NcParetoRequestDTO request, Long highestCount, Long countInterval) throws JRException {
        JRBeanCollectionDataSource ncParetoGroupDataSource = new JRBeanCollectionDataSource(ncParetoData);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC Pareto");
        parameters.put("dateRange", dateRange);
        parameters.put("groupByName", groupMap.get("columnHeader2"));

        //setheader names depending on quantity type
        if (request.getParetoOption().equals("Q")) {
            parameters.put("columnHeader1", "Quantity Nonconforming");
        }
        if (request.getParetoOption().equals("D")) {
            parameters.put("columnHeader1", "Defect Quantity");
        }
        if (request.getParetoOption().equals("C")) {
            parameters.put("columnHeader1", "Cost of Quality");
        }
        parameters.put("columnHeader2", groupMap.get("columnHeader2"));
        parameters.put("columnHeader3", groupMap.get("columnHeader3"));
        if("C".equals(request.getReportStyle())) {
            parameters.put("highestCount", highestCount.toString());
            parameters.put("countInterval", countInterval.toString());
        }
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncParetoGroupDataSource);
        return jasperPrint;
    }
    
    public ReportResponseDTO fillParetoCount(String compiledReportFilePath, NcParetoRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }
        //get map of joins and column headers
        Map<String,String> groupMap = setNcParetoGroupBy(request.getGroupBy());
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
        //get count list
        List<NcParetoDTO> ncParetoData = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        ncParetoData = nonconformanceDAO.ncParetoCountList(request, groupMap.get("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinNc") , groupMap.get("joinGroup"), businessUnits);

        ReportResponseDTO response = new ReportResponseDTO();

        if("C".equals(request.getReportStyle())) {
            List<List<NcParetoDTO>> partitionedLists = this.partitionNcParetoList(ncParetoData);
            List<JasperPrint> printList = new ArrayList<>();
            Long highestCount = (partitionedLists.get(0).get(0).getHeaderValue1() / 20 + 1) * 20;
            highestCount += highestCount / 10;
            Long countInterval = (highestCount / 10);

            for (List<NcParetoDTO> shortNcParetoDTO : partitionedLists) {
                shortNcParetoDTO = new ArrayList<>(addSpacePaddingToPartNumber(shortNcParetoDTO));
                JasperPrint jasperPrint = createNcParetoCountJasperReport(compiledReportFilePath, shortNcParetoDTO, dateRange, groupMap, request, highestCount, countInterval);
                printList.add(jasperPrint);
            }
            reportService.exportToPdfCustomFont(printList, response, "NC Pareto.pdf", "Source Han Sans");
        } else {
            JasperPrint jasperPrint = createNcParetoCountJasperReport(compiledReportFilePath, ncParetoData, dateRange, groupMap, request, 0L, 0L);
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC Pareto.pdf", "Source Han Sans");
        }

        long start = System.currentTimeMillis();
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));

        return response;
    }

    public JasperPrint createNcParetoJasperReport(String compiledReportFilePath, List<NcParetoDTO> ncParetoData, String dateRange, Map<String,String> groupMap, NcParetoRequestDTO request, Long highestCount, Long countInterval) throws JRException {
        JRBeanCollectionDataSource ncParetoGroupDataSource = new JRBeanCollectionDataSource(ncParetoData);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC Pareto");
        parameters.put("dateRange", dateRange);
        parameters.put("groupByName", groupMap.get("columnHeader2"));
        parameters.put("columnHeader1", "Nonconformance Count");
        parameters.put("columnHeader2", groupMap.get("columnHeader2"));
        parameters.put("columnHeader3", groupMap.get("columnHeader3"));
        parameters.put("ncParetoGroupDataSource", ncParetoGroupDataSource);
        if("C".equals(request.getReportStyle())) {
            parameters.put("highestCount", highestCount.toString());
            parameters.put("countInterval", countInterval.toString());
        }
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        return jasperPrint;
    }
    
    public ReportResponseDTO fillParetoNcCount(String compiledReportFilePath, NcParetoRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {        
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }
        //get map of joins and column headers
        Map<String,String> groupMap = setNcParetoGroupBy(request.getGroupBy());
        //set date
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        request.setDateFrom(dateFrom);
        request.setDateTo(dateTo);
        
        //NC Pareto Data      
        List<NcParetoDTO> ncParetoData = new ArrayList<>();

        fillNcPareto(ncParetoData, request, groupMap);

        ReportResponseDTO response = new ReportResponseDTO();

        if("C".equals(request.getReportStyle())) {
            List<List<NcParetoDTO>> partitionedLists = this.partitionNcParetoList(ncParetoData);
            List<JasperPrint> printList = new ArrayList<>();
            Long highestCount = (partitionedLists.get(0).get(0).getHeaderValue1() / 20 + 1) * 20;
            highestCount += highestCount / 10;
            Long countInterval = (highestCount / 10);

            for (List<NcParetoDTO> shortNcParetoDTO : partitionedLists) {
                shortNcParetoDTO = new ArrayList<>(addSpacePaddingToPartNumber(shortNcParetoDTO));
                JasperPrint jasperPrint = createNcParetoJasperReport(compiledReportFilePath, shortNcParetoDTO, dateRange, groupMap, request, highestCount, countInterval);
                printList.add(jasperPrint);
                reportService.exportToPdfCustomFont(printList, response, "NC_Pareto.pdf", "Source Han Sans");
            }
        } else {
            JasperPrint jasperPrint = createNcParetoJasperReport(compiledReportFilePath, ncParetoData, dateRange, groupMap, request, 0L, 0L);
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC_Pareto.pdf", "Source Han Sans");
        }

        long start = System.currentTimeMillis();
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));

        return response;
    }

    private void fillNcPareto(List<NcParetoDTO> ncParetoGroupDataSource, NcParetoRequestDTO req, Map<String,String> groupMap) {
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<NcParetoDTO> groupedList = nonconformanceDAO.ncParetoGroupList(req, groupMap.get("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinNc") , groupMap.get("joinGroup"), businessUnits, activeBySiteCode);
        for(NcParetoDTO listItem : groupedList){
            if(req.getReportOption().equals("D") && "R".equals(req.getReportStyle())){
                listItem.setNcParetoList(ncParetoNonconformList(req, listItem.getHeaderValue2(), groupMap.get("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinNc") , groupMap.get("joinGroup")));
            }
            ncParetoGroupDataSource.add(listItem);
        }  
    }
    
    private List<NcParetoListDTO> ncParetoNonconformList(NcParetoRequestDTO req, String group, String groupTable, String groupDesc, String joinNc, String joinGroup ){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<NcParetoListDTO> response = nonconformanceDAO.ncParetoNonconformList(req, group, groupTable, groupDesc, joinNc, joinGroup, businessUnits, activeBySiteCode);
        for(NcParetoListDTO ncList : response){
            ncList.setNcLine(ncParetoNcLineList(req, ncList.getNcsn()));
        }
        return response;
    }
    
    private List<NclineD> ncParetoNcLineList(NcParetoRequestDTO req, long ncsn){
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<NclineD> response = nonconformanceDAO.ncParetoLineDList(ncsn, businessUnits);
        return response;
    }
    
    private Map<String,String> setNcParetoGroupBy(String groupBy){
        Map<String,String> map = new HashMap<>();
        switch(groupBy){
            case "partNumber":
                map.put("joinNc", "nc.NC_PN");//nc column that is being used for join
                map.put("groupTable", "G_ITEM_MASTER");//Table that is being joined to
                map.put("joinGroup", "PART_NUMBER");//column used to join to nc table
                map.put("groupDesc", "PART_DESC");//description from the joined group
                map.put("columnHeader2", "Part Number");//actual Group by
                map.put("columnHeader3", "Description");
                break;
            case "supplier":
                map.put("joinNc", "nc.NC_SUPPLIER");
                map.put("groupTable", "G_VENDOR");
                map.put("joinGroup", "V_NUMBER");
                map.put("groupDesc", "V_NAME");
                map.put("columnHeader2", "Supplier");
                map.put("columnHeader3", "Description");
                break;
            case "causeCode":
                map.put("joinNc", "lnd.CAUSE_CODE");
                map.put("groupTable", "G_CAUSE_CODES");
                map.put("joinGroup", "CAUSE_CODE");
                map.put("groupDesc", "CAUSE_LONG_DESC");
                map.put("columnHeader2", "Cause Code");
                map.put("columnHeader3", "Description");
                break;
            case "dispositionCode": 
                map.put("joinNc", "lnd.DISPOSITION");
                map.put("groupTable", "G_DISP_CODES");
                map.put("joinGroup", "DIS_CODE");
                map.put("groupDesc", "DIS_LONG_DESC");
                map.put("columnHeader2", "Disposition Code");
                map.put("columnHeader3", "Description");
                break;
            case "ncType":
                map.put("joinNc", "nc.NC_TYPE");
                map.put("groupTable", "NC_TYPE");
                map.put("joinGroup", "TYPE_CODE");
                map.put("groupDesc", "TYPE_DESC");
                map.put("columnHeader2", "NC Type");
                map.put("columnHeader3", "Description");
                break;
            case "factoryCode":
                map.put("joinNc", "nc.NC_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("columnHeader2", "Factory Code");
                map.put("columnHeader3", "Description");
                break;
            case "defectCode": 
                map.put("joinNc", "ln.DEFECT_CODE");
                map.put("groupTable", "G_DEFECT_CODES");
                map.put("joinGroup", "DEFECT_CODE");
                map.put("groupDesc", "DEF_LONG_DESC");
                map.put("columnHeader2", "Defect Code");
                map.put("columnHeader3", "Description");
                break;
            case "project":
                map.put("joinNc", "nc.NC_PROJECT");
                map.put("groupTable", "G_PROJECT");
                map.put("joinGroup", "PROJECT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Project");
                map.put("columnHeader3", null);
                break;
            case "contract":
                map.put("joinNc", "nc.NC_CONTRACT");
                map.put("groupTable", "G_PROJECT");
                map.put("joinGroup", "CONTRACT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Contract");
                map.put("columnHeader3", null);
                break;
            case "workCenter":
                map.put("joinNc", "nc.WORK_CENTER");
                map.put("groupTable", "G_WORK_CENTER");
                map.put("joinGroup", "WORK_CENTER");
                map.put("groupDesc", "WC_DESC");
                map.put("columnHeader2", "Work Center");
                map.put("columnHeader3", "Description");
                break;
            case "processCode":
                map.put("joinNc", "nc.PROCESS_CODE");
                map.put("groupTable", "G_PROCESS_CODES");
                map.put("joinGroup", "PROCESS_CODE");
                map.put("groupDesc", "PROCESS_DESC");
                map.put("columnHeader2", "Process Code");
                map.put("columnHeader3", "Description");
                break;
            case "defectLocation": 
                map.put("joinNc", "ln.DEFECT_LOCATION");
                map.put("groupTable", "G_DEFECT_LOCATION");
                map.put("joinGroup", "DEFECT_LOCATION");
                map.put("groupDesc", "DEFECT_LOC_DESC");
                map.put("columnHeader2", "Defect Location");
                map.put("columnHeader3", "Description");
                break;
            case "locationCode":
                map.put("joinNc", "nc.NC_LOCATION");
                map.put("groupTable", "G_LOCATION_CODES");
                map.put("joinGroup", "LOCATE_CODE");
                map.put("groupDesc", "LOCATE_CODE_DESC");
                map.put("columnHeader2", "Location Code");
                map.put("columnHeader3", "Description");
                break;                
            default:
                break;
        }
        
        return map;
    }
    
    public ReportResponseDTO generateNcLabel(NcBaseDTO request) throws JRException, IOException, Exception {
        
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "ncLabelReport" + File.separator;
        String fileName = (request.getNcLabelVersion() == 1) ? "NCLabelReport.jasper" : "NCLabelReport2.jasper";
        compiledReportFilePath += fileName;
        response = this.fillNcLabel(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillNcLabel(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        AcIds acIds = accessConterolDAO.getLoginId(ncRecord.getNcInspector());
        
        List<NCLabel> labelContents = new ArrayList<>();
        NCLabel ncLabel = new NCLabel();
        ncLabel.setNcNumber(ncRecord.getNcnumber());
        ncLabel.setAuthor(acIds.getFirstname()+ ' ' + acIds.getLastname());

        DateFormat df = new SimpleDateFormat("dd-MMM-yyyy");
        String dateCreate = df.format(ncRecord.getNcDateCreat());
        ncLabel.setDate(dateCreate);
        
        ncLabel.setNcQty(ncRecord.getNcQtyNc() != null ? ncRecord.getNcQtyNc().stripTrailingZeros().toPlainString():"0");
        ncLabel.setWoNumber(ncRecord.getWorkOrder());
        ncLabel.setPartNumber(ncRecord.getNcPn());
        ncLabel.setRevision(ncRecord.getNcPnRev());
        ncLabel.setDefectLocation(ncRecord.getNcLocation());
        ncLabel.setDescription(ncRecord.getNcSummary());
        if(isNullorEmpty(ncLabel.getWoNumber())){
            ncLabel.setWoNumber("&&BLANK&&");
        }
        if(isNullorEmpty(ncLabel.getPartNumber())){
            ncLabel.setPartNumber("&&BLANK&&");
        }
        labelContents.add(ncLabel);

        JRBeanCollectionDataSource ncLabelDataSource = new JRBeanCollectionDataSource(labelContents);

        Map parameters = new HashMap();
        parameters.put("labelData", ncLabelDataSource);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdfCustomFont(jasperPrint, response, ncRecord.getNcnumber() + "_" + "NC_Label.pdf", "Source Han Sans");

        return response;
    }

    public ReportResponseDTO generateNcToCaRelReport(NcToCaReportRequestDTO request) throws JRException{
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncToCaRelation" + File.separator + "ncToCaRelReport.jasper";
        response = this.fillNcToCaRelReport(compiledReportFilePath, request); 
        return response;
    }
    
    public ReportResponseDTO fillNcToCaRelReport(String compiledReportFilePath, NcToCaReportRequestDTO request) throws JRException{
        ArrayList<NcToCaRelDataSourceDTO> dataSource = new ArrayList<>();
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        nonconformanceDAO.fillNcToCaRelationDataSource(dataSource, request, activeBySiteCode);
        JRBeanCollectionDataSource ncToCaRelationDataSource = new JRBeanCollectionDataSource(dataSource);
        
        String reportName = "NC_to_CA_Relation";
        Map parameters = new HashMap();
        parameters.put("reportHeader", reportName);
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncToCaRelationDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if(request.isIsReportTypePDF()){
            reportService.exportToPdfCustomFont(jasperPrint, response, reportName + ".pdf", "Source Han Sans");
        }else{
            reportService.exportToExcel(jasperPrint, response, reportName + ".xls");
        }
        return response;
        
    }
    
    private String getSqlQueryForNcProcessReportFromUI(Session session, long ncsn, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(session, businessUnit);
        String sqlQuery = "Query\n\nSELECT C.*, D.LASTNAME AS MODIFIED_LAST, D.FIRSTNAME AS MODIFIED_FIRST, E.LASTNAME AS\n" +
            "INSPECT_LAST, E.FIRSTNAME AS INSPECT_FIRST, GIM.PART_DESC, GIM.PART_DESC2,\n" +
            "GIM.UNIT_OF_MEASURE, PROG.PROGRAM_DESC, GVEN.V_NAME,GIM.PART_STD_COST as\n" +
            "GIM_PART_STD_COST, GWO.PART_STD_COST, RI.PURCH_PRICE, GPC.PART_CRITICALITY_DESC,\n" +
            "GTM.TOOL_NUM_DESC FROM\n" +
            "NONCONFORM C LEFT JOIN AC_IDS D ON (C.WHO_MODIFIED=D.LOGINID)\n" +
            "LEFT JOIN G_ITEM_MASTER GIM ON (C.NC_PN=GIM.PART_NUMBER)\n" +
            "AND (GIM.BUSINESS_UNIT IN :businessUnitList)\n" +
            "LEFT JOIN G_PROGRAM_CODE PROG ON (C.NC_PROGRAMCODE=PROG.PROGRAM_CODE)\n" +
            "AND (PROG.BUSINESS_UNIT IN :businessUnitList)\n" +
            "LEFT JOIN AC_IDS E ON (C.NC_INSPECTOR=E.LOGINID)\n" +
            "LEFT JOIN G_VENDOR GVEN ON (C.NC_SUPPLIER=GVEN.V_NUMBER)\n" +
            "AND (GVEN.BUSINESS_UNIT IN :businessUnitList)\n" +
            "LEFT JOIN G_WORK_ORDERS GWO ON (C.WORK_ORDER=GWO.WORK_ORDER)\n" +
            "AND (GWO.BUSINESS_UNIT IN :businessUnitList)\n" +
            "LEFT JOIN G_PART_CRITICALITY GPC ON (C.NC_PART_CRITICALITY=GPC.PART_CRITICALITY_CODE)\n" +
            "AND (GPC.BUSINESS_UNIT IN :businessUnitList)\n" +
            "LEFT JOIN RI_RECORD RI ON (C.NC_REC_NUM=RI.RECEIVER_NUM)\n" +
            "AND (C.BUSINESS_UNIT=RI.BUSINESS_UNIT)\n" +
            "LEFT JOIN GT_MASTER GTM ON (C.NC_TOOL_NUM=GTM.TOOL_NUM)\n" +
            "AND (C.BUSINESS_UNIT=GTM.BUSINESS_UNIT)\n" +
            "WHERE (C.Business_Unit = ':businessUnit')\n" +
            "AND (\n" +
            "(C.NCSN in (:ncsn))\n" +
            ")\n" +
            "order by C.NCSN";
            if(!businessUnitList.isEmpty()){
                sqlQuery = sqlQuery.replaceAll(":businessUnitList", "('" + String.join("' ,'", businessUnitList) + "')");
            } else {
                sqlQuery = sqlQuery.replaceAll(":businessUnitList", "('" + businessUnit + "')");
            }
            sqlQuery = sqlQuery.replaceAll(":businessUnit", businessUnit);
            sqlQuery = sqlQuery.replaceAll(":ncsn", Long.toString(ncsn));
        return sqlQuery;
    }

    
    public ReportResponseDTO generateNcListingReport(NcListingReportRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = "";
        if(!request.isWithLineAndDesc()){
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncListing" + File.separator + "ncListingReport.jasper";
        }
        else{
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncListing" + File.separator + "ncListingReportWithLineItem.jasper";
        }
        response = this.fillncListingReport(compiledReportFilePath, request);
        return response;
    }
    public ReportResponseDTO fillncListingReport(String compiledReportFilePath, NcListingReportRequestDTO request) throws  JRException, IllegalArgumentException {
        ArrayList<NcListingReportPrintDTO> ncListingCollection = new ArrayList<>();
        Map<String,String> groupMap = setNcListingGroup(request.getGroupBy());
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ncListingCollection.addAll(nonconformanceDAO.getNcListingForReport(request, userInfo.getLoginId(), userInfo.getBusinessUnit(), businessUnits, groupMap, userInfo.isActivateSupplierBySiteCode()));
        JRBeanCollectionDataSource ncListingSource = new JRBeanCollectionDataSource(ncListingCollection);
        
        Map parameters = new HashMap();
        String sqlString = nonconformanceDAO.getNcListingReportSql(request, userInfo.getLoginId(), userInfo.getBusinessUnit(), groupMap, userInfo.isActivateSupplierBySiteCode());
        sqlString += "\n";
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        parameters.put("reportHeader", "NC Listing");
        parameters.put("groupBy", request.getGroupBy());
        parameters.put("dateRange", dateRange);
        parameters.put("groupByName", groupMap.get("columnHeader2"));
        if(request.isShowSqlQuery()){
            parameters.put("sqlString",sqlString);
        }
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncListingSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if(request.isIsReportTypePDF()) {
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC_Listing.pdf", "Source Han Sans");
        } else {
            reportService.exportToExcel(jasperPrint, response, "NC_Listing.xls");
        }
        return response;
    }
    
    private Map<String,String> setNcListingGroup(String groupBy){
        Map<String,String> map = new HashMap<>();
        switch(groupBy){
            case "partNumber":
                map.put("joinNc", "NONCONFORM.NC_PN");//nc column that is being used for join
                map.put("groupTable", "G_ITEM_MASTER");//Table that is being joined to
                map.put("joinGroup", "PART_NUMBER");//column used to join to nc table
                map.put("groupDesc", "PART_DESC");//description from the joined group
                map.put("columnHeader2", "Part Number");//actual Group by
                map.put("columnHeader3", "Description");
                break;
            case "supplier":
                map.put("joinNc", "NONCONFORM.NC_SUPPLIER");
                map.put("groupTable", "G_VENDOR");
                map.put("joinGroup", "V_NUMBER");
                map.put("groupDesc", "V_NAME");
                map.put("columnHeader2", "Supplier");
                map.put("columnHeader3", "Description");
                break;
            case "ncType":
                map.put("joinNc", "NONCONFORM.NC_TYPE");
                map.put("groupTable", "NC_TYPE");
                map.put("joinGroup", "TYPE_CODE");
                map.put("groupDesc", "TYPE_DESC");
                map.put("columnHeader2", "NC Type");
                map.put("columnHeader3", "Description");
                break;
            case "factoryCode":
                map.put("joinNc", "NONCONFORM.NC_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("columnHeader2", "Factory Code");
                map.put("columnHeader3", "Description");
                break;
            case "project":
                map.put("joinNc", "NONCONFORM.NC_PROJECT");
                map.put("groupTable", "G_PROJECT");
                map.put("joinGroup", "PROJECT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Project");
                map.put("columnHeader3", null);
                break;
            case "locationCode":
                map.put("joinNc", "NONCONFORM.NC_LOCATION");
                map.put("groupTable", "G_LOCATION_CODES");
                map.put("joinGroup", "LOCATE_CODE");
                map.put("groupDesc", "LOCATE_CODE_DESC");
                map.put("columnHeader2", "Location Code");
                map.put("columnHeader3", "Description");
                break;                
            default:
                break;
        }
        
        return map;
    }
    
    public ReportResponseDTO generateNcHistoryReport(NcHistoryReportRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ncHistory" + File.separator + "ncHistory.jasper";
        response = this.fillNcHistoryReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillNcHistoryReport(String compiledReportFilePath, NcHistoryReportRequestDTO request) throws  JRException, IllegalArgumentException {
        ArrayList<NcHistoryReportPrintDTO> ncHistoryList = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ncHistoryList.addAll(nonconformanceDAO.ncHistoryListForReport(request, userInfo.getLoginId(), userInfo.getBusinessUnit(), businessUnits, userInfo.isActivateSupplierBySiteCode()));
        Boolean ipg = "partNumber".equals(request.getGroupBy());
        ncHistoryList.stream().forEach( e -> e.setPartGroup(ipg) );
        JRBeanCollectionDataSource caHistoryDataSource = new JRBeanCollectionDataSource(ncHistoryList);
        String sqlString = nonconformanceDAO.getNcHistoryReportSql(request, userInfo.getLoginId(), userInfo.getBusinessUnit(), userInfo.isActivateSupplierBySiteCode());
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        Map parameters = new HashMap();
        parameters.put("reportHeader", "NC History");
        parameters.put("groupBy", request.getGroupBy());
        parameters.put("dateRange", dateRange);
        
        if ("partNumber".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Part Number"); 
        }          
        else if ("supplier".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Supplier"); 
        }       
        else if ("project".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Project"); 
        } 
        else if ("ncType".equals(request.getGroupBy())) {
            parameters.put("groupByName", "NC Type"); 
        } 
        else if ("factoryCode".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Factory Code"); 
        } 
        
        if(request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }   
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, caHistoryDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if(request.isIsReportTypePDF()) {
            reportService.exportToPdfCustomFont(jasperPrint, response, "NC History.pdf", "Source Han Sans");
        } else {
            reportService.exportToExcel(jasperPrint, response, "NC History.xls");
        }
        return response;
    }

    public NcTypesForReportResponseDTO getNcTypesForReport(BaseRequestDTO request) {
        NcTypesForReportResponseDTO response = new NcTypesForReportResponseDTO();
        List<String> allowedNCTypes = utilService.getViewAllowedTypeList("NCTypesView");
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<NcTypeExtDTO> activeNcTypeRecords = new ArrayList<>();
        if(utilService.isSupplierRestricted()) {
            if(!isNull(allowedNCTypes) && !allowedNCTypes.isEmpty()) {
                activeNcTypeRecords = ncTypeDAO.getNcTypeList(businessUnitList, allowedNCTypes);
            }
        } else {
            activeNcTypeRecords = ncTypeDAO.getNcTypeList(businessUnitList);
        }
        List<String> activeNcTypes = activeNcTypeRecords.stream().map(NcTypeExtDTO::getTypeCode).distinct().sorted().collect(Collectors.toList());
        response.setActiveNcTypes(activeNcTypes);
        List<NcTypeHist> inactiveNcTypeRecords = new ArrayList<>();
        if(utilService.isSupplierRestricted()) {
            if(!isNull(allowedNCTypes) && !allowedNCTypes.isEmpty()) {
                inactiveNcTypeRecords = ncTypeDAO.getNcTypeHistoryList(businessUnitList, allowedNCTypes);
            }
        } else {
            inactiveNcTypeRecords = ncTypeDAO.getNcTypeHistoryList(businessUnitList, null);
        }
        List<String> inactiveNcTypes = inactiveNcTypeRecords.stream().map(NcTypeHist::getTypeCode).distinct().sorted().collect(Collectors.toList());
        response.setAllNcTypes(inactiveNcTypes);
        return response;
    }
    
    private String getCurrentLocalDateTimeStamp() {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }
    
     public List<AttachmentResponseDTO> getAttachmentListForNcReport(AttachmentRequestDTO aRequest) throws SQLException {
        List <AttachmentResponseDTO> responseList = new ArrayList<>();
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(aRequest);
            
            if (responses != null && responses.size() > 0) {
                for (AttachmentResponseDTO response : responses) {
                    if (response.getDmsn() != null && response.getDmsn() > 0) {
                        populateAttachmentForDmLinkDoc(responseList, response);
                    } else {
                        AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();

                        tempRequest.setAtSn(response.getAtSn());
                        tempRequest.setAtRev(response.getAtRev());
                        tempRequest.setAttachmentGrp(response.getAttachmentGrp());
                        tempRequest.setBusinessUnit(response.getBusinessUnit());

                        tempRequest.setModuleType(aRequest.getModuleType());
                        tempRequest.setrStatus(aRequest.getrStatus());
                        responseList.add(attachmentsDAO.getAttachment(tempRequest));
                    }
                }
            } 
        }        
        return responseList;
    }

    public void populateAttachmentForDmLinkDoc(List <AttachmentResponseDTO> responseList, AttachmentResponseDTO response) throws SQLException {
        DmDocument doc = dmDocumentDAO.getDmDocument(response.getDmsnBusinessUnit(), response.getDmsn());
        if (doc.getDmrsn() > 0) {
            DmRepository rep = dmDocumentDAO.getDmRepository(doc.getBusinessUnit(), doc.getDmrsn());
            if (rep != null && rep.getDocument() != null) {
                response.setAttachment(rep.getDocument());
                responseList.add(response);
            }
        }
    }

    private List<DataSegmentForReportDTO> fillDataSegmentData(List<CustomElementDTO> customElements, List<NcCustomData> customElementsData, List <Long> attachmentList) throws SQLException {
        ArrayList<DataSegmentForReportDTO> dataSegmentFieldsList = new ArrayList<>();
        String buTimeZoneId = userInfo.getTimeZoneInfo().getTimeZone();

        for (CustomElementDTO customElement : customElements) {
            NcCustomData customElementData = customElementsData.stream().filter(element -> element.getElementId() == customElement.getElementId()).findFirst().orElse(null);
            if (!isNull(customElementData)) {
                DataSegmentForReportDTO dataSegmentForReport = new DataSegmentForReportDTO();
                dataSegmentForReport.setFieldLabel(customElement.getLabel());
                dataSegmentForReport.setAttachmentType(false);

                switch (customElement.getElementType()) {
                    case "input":
                    case "checkbox":
                    case "dropdown":
                    case "radiogroup":
                        dataSegmentForReport.setFieldValue(customElementData.getTextValue());
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        break;
                    case "textarea":
                        dataSegmentForReport.setFieldValue(memoService.getMemoText(new MemoRequestDTO("NC", "A", customElementData.getTextMtsn(), customElementData.getBusinessUnit()), customElementData.getBusinessUnit()).getText());
                        dataSegmentForReport.setFieldValue(utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(dataSegmentForReport.getFieldValue())));
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        break;
                    case "attachmentbarWithTextarea":
                        dataSegmentForReport.setFieldValue(memoService.getMemoText(new MemoRequestDTO("NC", "A", customElementData.getTextMtsn(), customElementData.getBusinessUnit()), customElementData.getBusinessUnit()).getText());
                        dataSegmentForReport.setFieldValue(utilService.removeImageTagFromHtml(StringHelper.filterMemoTextForPdf(dataSegmentForReport.getFieldValue())));
                        if (!isNull(customElementData.getAttachmentGrp()) && (customElementData.getAttachmentGrp() > 0)) {
                            dataSegmentForReport.setAttachmentNames(reportService.getAttachmentFileNameList(customElementData.getAttachmentGrp(), customElementData.getBusinessUnit(), "A", "NC"));
                            dataSegmentForReport.setAttachmentType(true);
                            attachmentList.add(customElementData.getAttachmentGrp());
                        }
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        break;
                    case "number":
                        if (!isNull(customElementData.getNumberValue())) {
                            dataSegmentForReport.setFieldValue(customElementData.getNumberValue().toString());
                        }
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        break;
                    case "date":
                    case "datetime":
                        if (!isNull(customElementData.getDateValue())) {
                            dataSegmentForReport.setFieldValue(formatDateToString(dateUtils.convertToBuTimeZone(customElementData.getDateValue(), buTimeZoneId)));
                        }
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        break;
                    case "timeControlled":
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("startTime"),
                                formatDateToString(dateUtils.convertToBuTimeZone(customElementData.getStartTime(), buTimeZoneId)));
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("endTime"),
                                formatDateToString(dateUtils.convertToBuTimeZone(customElementData.getEndTime(), buTimeZoneId)));
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("elaspedTime"),
                                isNull(customElementData.getElapsedTime()) ? null : customElementData.getElapsedTime().toString());
                        dataSegmentFieldsList.add(dataSegmentForReport);
                        JsonFactory factory = new JsonFactory();
                        JsonParser parser  = null;
                        try {
                            parser = factory.createParser(customElement.getAttributes());
                        while(!parser.isClosed()){
                            JsonToken jsonToken = parser.nextToken();

                            if(JsonToken.FIELD_NAME.equals(jsonToken)){
                                String fieldName = parser.getCurrentName();
                                System.out.println(fieldName);
                                jsonToken = parser.nextToken();
                                if ("duration".equals(fieldName) || "minDuration".equals(fieldName) || "maxDuration".equals(fieldName)) {
                                    dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment(fieldName), parser.getValueAsString());
                                    dataSegmentFieldsList.add(dataSegmentForReport);
                                }
                            }
                        }
                        } catch (IOException e) {
                            e.printStackTrace();
                        }
                        break;
                    default:
                        break;

                }
            }
        }
        return dataSegmentFieldsList;
    }

    private List<DataSegmentForReportDTO> getDataSegmentFieldsList(CustomElementGetResponseDTO customElementResponse, long ncsn, String screenName, String ncLetter, long ncLine, String businessUnit, List <Long> attachmentList) throws SQLException {
        List<Long> elementIdList = customElementResponse.getElements().stream()
                .map(object -> object.getElementId())
                .collect(Collectors.toList());
        NcCustomDataGetRequestDTO ncCustomDataGetRequestDTO = new NcCustomDataGetRequestDTO();
        ncCustomDataGetRequestDTO.setElementId(elementIdList);
        ncCustomDataGetRequestDTO.setBusinessUnit(businessUnit);
        ncCustomDataGetRequestDTO.setNcsn(ncsn);
        ncCustomDataGetRequestDTO.setScreenName(screenName);
        ncCustomDataGetRequestDTO.setNcLetter(ncLetter);
        ncCustomDataGetRequestDTO.setNcLine(ncLine);
        NcCustomDataGetResponseDTO ncCustomDataResponse = customDataCaptureService.getNcCustomElementsData(ncCustomDataGetRequestDTO);
        if (!isNull(ncCustomDataResponse) && !isNull(ncCustomDataResponse.getCustomElementsData()) && ncCustomDataResponse.getCustomElementsData().size() > 0) {
            return fillDataSegmentData(customElementResponse.getElements(), ncCustomDataResponse.getCustomElementsData(), attachmentList);
        }
        return null;
    }

    private String getConvertedNcStatus(String status){
        switch(status) {
            case "SPR":
                return "Supervisor Review";
            case "WPD":
                return "Pre Disposition";
            case "WD":
                return "Disposition";
            case "WA":
                return "Approval";
            case "WCL":
                return "Waiting Closure";
            case "CLS":
                return "Closed";
            default:
                return status;
        }
    }

    private String getLabelsForTimeControlledDataSegment(String fieldName){
        switch(fieldName) {
            case "startTime":
                return "Start Time";
            case "endTime":
                return "End Time";
            case "elaspedTime":
                return "Elapsed Time(in Minutes)";
            case "minDuration":
                return "Minimum Duration";
            case "maxDuration":
                return "Maximum Duration";
            case "duration":
                return "Duration";
            default:
                return fieldName;
        }
    }

    private NcProcessreportHeaderContentDTO getHeaderContents(Nonconform ncRecord) {//NOPMD
        NcProcessreportHeaderContentDTO headerContent = new NcProcessreportHeaderContentDTO();
        if(!isNullorEmpty(ncRecord.getNcnumber())){
            headerContent.setNcNumber(ncRecord.getNcnumber());
        }
        if(!isNull(ncRecord.getNcRev())){
            headerContent.setRevision(ncRecord.getNcRev());
        }
        if(!isNull(ncRecord.getNcQtyNc())){
            headerContent.setNcQtyNc(ncRecord.getNcQtyNc());
        }
        if(!isNullorEmpty(ncRecord.getNcStatus())) {
            headerContent.setNcStatus(getConvertedNcStatus(ncRecord.getNcStatus()));
        }
        if(!isNullorEmpty(ncRecord.getNcWhoResp())){
            headerContent.setNcWhoResp(ncRecord.getNcWhoResp());
            List<String> buList = new ArrayList<>(Arrays.asList(ncRecord.getBusinessUnit()));
            headerContent.setNcWhoRespName(getFullNameOfAssignedTo(ncRecord.getNcWhoResp(), buList));
        }
        if(!isNullorEmpty(ncRecord.getNcInspector())){
            headerContent.setNcInspector(ncRecord.getNcInspector());
            AcIds inspector = accessConterolDAO.getLoginId(ncRecord.getNcInspector());
            String inspectorName = ncRecord.getNcInspector();
            if(inspector != null) {
                StringBuilder inspectorNameBuilder = new StringBuilder(20);
                if (!isNullorEmpty(inspector.getFirstname())) {
                    inspectorNameBuilder.append(inspector.getFirstname());
                    inspectorNameBuilder.append(" ");
                }
                if (!isNullorEmpty(inspector.getLastname())) {
                    inspectorNameBuilder.append(inspector.getLastname());
                }
                inspectorName = inspectorNameBuilder.toString();
            }
            headerContent.setNcWhoInspName(inspectorName);
        }
        if(!isNullorEmpty(ncRecord.getBusinessUnit())) {
            headerContent.setBusinessUnit(ncRecord.getBusinessUnit());
        }
        return headerContent;
    }

    public String getFullNameOfAssignedTo(String assignedTo, List<String> buList) {
        String authorName = "";
        if(TipUtils.isApprovalGroup(assignedTo)) {
            GApprGroups gApprGrp = gApprovalGrpDao.getGApprovalGroups(buList,assignedTo,"");
            if(gApprGrp != null) {
                authorName = gApprGrp.getGroupName();
            }
        } else {
            AcIds author = accessConterolDAO.getLoginId(assignedTo);
            if(author != null && !isNullorEmpty(author.getFirstname())){
                authorName += author.getFirstname();
            }
            if( author != null && !isNullorEmpty(author.getLastname())) {
                authorName += " " + author.getLastname();
            }
        }
        return authorName;
    }

    public ReportResponseDTO generateNcDfctCsv(String fileName, NcDfctCSVGenerateRequestDTO req){
        ArrayList<CSVField> header = new ArrayList<>();
        header.add(new CSVField("ncnumber", "NCNUMBER"));
        header.add(new CSVField("ncPn", "NC_PN"));
        header.add(new CSVField("partDesc", "PART_DESC"));
        header.add(new CSVField("ncPo", "NC_PO"));
        header.add(new CSVField("ncQtyNc", "NC_QTY_NC"));
        header.add(new CSVField("loginid", "LOGINID"));
        header.add(new CSVField("ncSummary", "NC_SUMMARY"));
        header.add(new CSVField("ncReferenceDoc", "NC_REFERENCE_DOC"));

        List<Map<String, String>> entries = new ArrayList<>();
        Map<String, String> entry = new HashMap<>();
        if(req.getNcnumber() != null) {
            entry.put("ncnumber", req.getNcnumber());
        }
        if(req.getNcPn() != null) {
            entry.put("ncPn", req.getNcPn());
        }
        if(req.getPartDesc() != null) {
            entry.put("partDesc", req.getPartDesc());
        }
        if(req.getNcPo() != null) {
            entry.put("ncPo", req.getNcPo());
        }
        if(req.getNcQtyNc() != null) {
            entry.put("ncQtyNc", String.valueOf(req.getNcQtyNc()));
        }
        if(req.getLoginid() != null) {
            entry.put("loginid", req.getLoginid());
        }
        if(req.getNcSummary() != null) {
            entry.put("ncSummary", req.getNcSummary());
        }
        if(req.getNcReferenceDoc() != null) {
            entry.put("ncReferenceDoc", req.getNcReferenceDoc());
        }
        entries.add(entry);
        return csvFileGenerateService.generateCSV(fileName, header, entries);
    }

    private List<NcConclusionPopupReportDTO> fetchNcConclusionPopupRecordForReport(String businessUnit, long ncSn, String letter, Long line) {
        List<NcConclusionPopupReportDTO> ncConclusionPopupList = new ArrayList<>();
        List<NcConclusionPopup> popupRecordList = commonCodeMaintService.getTipPopupData(
                new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(), ncSn, letter, true, line, businessUnit)
        ).getNcConclusionPopupList();
        if(!ListUtils.isListNullOrEmpty(popupRecordList)) {
            for(NcConclusionPopup popupRecord: popupRecordList) {
                NcConclusionPopupReportDTO popupReportDTO = new NcConclusionPopupReportDTO();
                BeanUtils.copyProperties(popupRecord, popupReportDTO);

                MemoRequestDTO memoDto = new MemoRequestDTO("NC", "A", popupRecord.getCommentsMtsn());
                String commentsText = StringHelper.filterMemoTextForPdf(memoService.getMemoText(memoDto, popupRecord.getBusinessUnit()).getText());
                popupReportDTO.setCommentsText(utilService.removeImageTagFromHtml(commentsText));

                Date dateModified = dateUtils.convertToBuTimeZone(popupRecord.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                popupReportDTO.setDateModified(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateModified));

                ncConclusionPopupList.add(popupReportDTO);
            }
        } else {
            ncConclusionPopupList.add(new NcConclusionPopupReportDTO());
        }
        return ncConclusionPopupList;
    }

    private List<NcGenPop1PrintReportDTO> getNcGenPop1DataForReport(TipPopupRequestResponseDTO popupData) {
        String buTimeZoneId = userInfo.getTimeZoneInfo().getTimeZone();
        List<NcGenericPop1> ncGenericPopup1List = popupData.getNcGenericPopup1List();
        List<NcGenPop1PrintReportDTO> ncGenPop1PrintReportList = new ArrayList<>();
        for (NcGenericPop1 ncGenericPop1 : ncGenericPopup1List) {
            NcGenPop1PrintReportDTO ncGenPop1PrintReport = new NcGenPop1PrintReportDTO();
            BeanUtils.copyProperties(ncGenericPop1, ncGenPop1PrintReport);
            ncGenPop1PrintReport.setOperDateFailure(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncGenericPop1.getOperDateFailure(), buTimeZoneId)));
            ncGenPop1PrintReport.setQualDateFailure(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncGenericPop1.getQualDateFailure(), buTimeZoneId)));
            ncGenPop1PrintReport.setOperDateRemove(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncGenericPop1.getOperDateRemove(), buTimeZoneId)));
            ncGenPop1PrintReport.setQualDateRemove(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncGenericPop1.getQualDateRemove(), buTimeZoneId)));
            ncGenPop1PrintReport.setTestTechDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncGenericPop1.getTestTechDate(), buTimeZoneId)));
            ncGenPop1PrintReportList.add(ncGenPop1PrintReport);
        }
        return ncGenPop1PrintReportList;
    }

    private List<NcClsPopup1ReportDTO> getNcClsPop1DataForReport(TipPopupRequestResponseDTO popupData) {
        String buTimeZoneId = userInfo.getTimeZoneInfo().getTimeZone();
        List<NcClsPopup> ncClsPopup1List = popupData.getNcClsPopup1List();
        List<NcClsPopup1ReportDTO> ncClsPopup1ListForReport = new ArrayList<>();
        for (NcClsPopup ncClsPopup : ncClsPopup1List) {
            NcClsPopup1ReportDTO ncClsPop1PrintReport = new NcClsPopup1ReportDTO();
            BeanUtils.copyProperties(ncClsPopup, ncClsPop1PrintReport);
            ncClsPop1PrintReport.setInspDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncClsPopup.getInspDate(), buTimeZoneId)));
            ncClsPop1PrintReport.setMfgDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncClsPopup.getMfgDate(), buTimeZoneId)));
            ncClsPop1PrintReport.setLicDate(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(ncClsPopup.getLicDate(), buTimeZoneId)));
            ncClsPop1PrintReport.setNcLetterAndLineNumber(ncClsPopup.getNcLetter() + ncClsPopup.getLineNumber());
            ncClsPopup1ListForReport.add(ncClsPop1PrintReport);
        }
        return ncClsPopup1ListForReport;
    }

    private List<NcCustInterfacePopup2ReportDTO> getNcCustInterfacePopup2DataForReport(TipPopupRequestResponseDTO popupData) {
        List<NcCustInterfacePopup2ReportDTO> reportDTOList = new ArrayList<>();
        if(ListUtils.isListNullOrEmpty(popupData.getNcCustInterfacePopup2List())) {
            reportDTOList.add(new NcCustInterfacePopup2ReportDTO());
        } else {
            for (NcCustInterfacePopup2 popupRecord : popupData.getNcCustInterfacePopup2List()) {
                NcCustInterfacePopup2ReportDTO reportDTO = new NcCustInterfacePopup2ReportDTO();
                BeanUtils.copyProperties(popupRecord, reportDTO);
                Date dateModified = dateUtils.convertToBuTimeZone(popupRecord.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                reportDTO.setDateModified(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateModified));
                reportDTOList.add(reportDTO);
            }
        }
        return reportDTOList;
    }
}
