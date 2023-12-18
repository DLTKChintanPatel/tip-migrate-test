// LINT_TAG 6EF9F64FC31FFB96F8B0BE96485FF05E6FE12B97722B4B7D79844537CF2DF6D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartCertificationsDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorPncert;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationsResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrPnCertListDTO;
import com.tiptech.tipqaservices.dto.SrPnCertParamsResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPartCertificationListDTO;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 *
 * @author lgh
 */

@Service(value = "SupplierPartCertificationsService")
@Scope("singleton")
public class SupplierPartCertificationsService {
    @Autowired
    private SupplierPartCertificationsDAO partCertificationsDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private SrSetupDAO srSetupDao;
    
    @Autowired
    private GVendorSurveyDAO gVendorSurveyDao;
    
    @Autowired
    private ItemDAO itemDao;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DMDocumentService dmDocumentService;
    
    public List<SupplierPartCertificationsResponseDTO> getPartCertifications(PortalRequestDTO aRequest) {
        List<SrPnCert> results = partCertificationsDAO.getPartCertifications(aRequest.getSupplier(), aRequest.getSiteCode(), aRequest.getBusinessUnit(), aRequest.getActivateSupplierBySiteCode());       

        List<SupplierPartCertificationsResponseDTO> partCertifications = new ArrayList(results.size());
        for (SrPnCert pnCert: results){
            if (!exportLicenseSvc.exportRestricted(pnCert.getPartNumber(), "", true)) {            
                SupplierPartCertificationsResponseDTO responseDTO = new SupplierPartCertificationsResponseDTO();
                responseDTO.setSiteCode(pnCert.getSiteCode());
                responseDTO.setBusinessUnit(pnCert.getBusinessUnit());
                responseDTO.setPartNumber(pnCert.getPartNumber());
                responseDTO.setCertified((pnCert.getCertificationFlag().equals("T")));
                responseDTO.setLoginId(pnCert.getLoginId());
                responseDTO.setChangeDate(pnCert.getChangeDate());
                partCertifications.add(responseDTO);
            }
        }
        return partCertifications;
    }
    
    public SrPnCertListDTO getSupplierPartCertifications(BaseSupplierRequestDTO aRequest) {
        SrPnCertListDTO response = new SrPnCertListDTO();
        if ( aRequest.isManageSupplierBySiteCode() && StringUtils.isEmpty(aRequest.getSiteCode()) ) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING");
            return response;
        }
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(aRequest.getBusinessUnit());
        businessUnitList.add(aRequest.getMasterBusinessUnit());
        List<SupplierPartCertificationDTO> results = partCertificationsDAO.getSupplierPartCertifications(aRequest.getSupplierNumber(), aRequest.getSiteCode(), aRequest.getBusinessUnit(), businessUnitList);       
        List<SupplierPartCertificationDTO> partCertifications = new ArrayList();
        for(SupplierPartCertificationDTO pnCert: results){
            if (!exportLicenseSvc.exportRestricted(pnCert.getPartNumber(), "", true)) {            
                partCertifications.add(pnCert);
            }
        }
        response.setPnCertifications(partCertifications);
        return response;
    }
    
     public SrPnCertListDTO updateSupplierPartCertifications(SupplierPartCertificationListDTO req) throws Exception {
        SrPnCertListDTO response = new SrPnCertListDTO();
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty(req.getSiteCode()) ) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("MANAGE_BY_SITE_ERR");
            return response;
        }

        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<SupplierPartCertificationDTO> pnCertificationFromDb = partCertificationsDAO.getSupplierPartCertifications(req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnits);       
        List<SupplierPartCertificationDTO> pnCertDto = req.getPartCertifications();
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
        String currentUser = utilService.getCurrentLoginId();
        Date currentDate = dateUtils.getCurrentUTCDate();
        /** Delete part certification **/
        for(int j=0; j< pnCertificationFromDb.size(); j++){
            boolean found = false;
            for(int i=0; i< pnCertDto.size(); i++){
                if(pnCertDto.get(i).getPartNumber().equals(pnCertificationFromDb.get(j).getPartNumber())){
                    found = true;
                    pnCertDto.get(i).setIsExistInDb(true);
                    pnCertDto.get(i).setListIndex(j);
                }
            }
            if (!found) {
                SrPnCert srPnCerts = new SrPnCert();
                BeanUtils.copyProperties(pnCertificationFromDb.get(j), srPnCerts);
                partCertificationsDAO.deletePnCert(srPnCerts, latestSupplierRevision, currentUser, currentDate);
                DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(srPnCerts.getPnCertAttachmentGrp(), "SR",
                        srPnCerts.getBusinessUnit(), null, true);
                dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
            }
        }
        
        /** Create/Update part certifications **/
        for(SupplierPartCertificationDTO partCertification: pnCertDto){
            boolean isNew = !partCertification.isIsExistInDb();
            boolean canSave = false;
//            boolean updateRiMaster = false;
            SrPnCert srPnCert = new SrPnCert();
            
            this.updatePnCertComments(partCertification);
            if(isNew){
                srPnCert = new SrPnCert();
                BeanUtils.copyProperties(partCertification, srPnCert);
                canSave = true;
//                updateRiMaster = true;
            }else{
                SupplierPartCertificationDTO pnCertDtoOriginal = pnCertificationFromDb.get(partCertification.getListIndex());
                SrPnCert originalSrPnCert = new SrPnCert();
                BeanUtils.copyProperties(pnCertDtoOriginal, originalSrPnCert);
                BeanUtils.copyProperties(pnCertDtoOriginal, srPnCert);
                BeanUtils.copyProperties(partCertification, srPnCert);
                String[] excludedProperties = {"srPnCertPk", "changeDate", "loginId"};
                canSave = (PropertyHelper.isModified(originalSrPnCert, srPnCert, false, excludedProperties) || 
                        (partCertification.isCommentTextChanged())); 
                if(!originalSrPnCert.getSkipLotApproved().equals(srPnCert.getSkipLotApproved())){
                    //updateRelation RI_MASTER on skip lot value change
//                    updateRiMaster = true;
                }
            }
            //Validate part number and manufacture part(pnly if it is exist)
            ResultAndMessage validation = validationService.validatePartAndMfgPart(srPnCert.getPartNumber(), srPnCert.getMfgPartNumber(), srPnCert.getBusinessUnit());
            if(!validation.isSuccessful && validation.message != null){
                response.setMessage(validation.message); 
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                canSave = false;
            }
            
            if (canSave) {
                this.updateSrPnCert(srPnCert, req);
                boolean success = partCertificationsDAO.updatePartCertification(srPnCert, latestSupplierRevision);
                if(success){
                    this.updateGHostVendorProcess(partCertification, req);
                    if("T".equalsIgnoreCase(req.getUseInSkipLot()) && "T".equalsIgnoreCase(req.getSkipLotUseSupplier())){
                        this.updateRiMaster(srPnCert, req);
                    }
                }
                response.setRefreshGrid(true);
            }
        }
        List<SupplierPartCertificationDTO> responseList = partCertificationsDAO.getSupplierPartCertifications(req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnits);       
        response.setPnCertifications(responseList);
        return response;
    }
     
    private void updateRiMaster(SrPnCert srPnCert, SupplierPartCertificationListDTO request) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        List<RiMaster> riMasterRecords= itemDao.getRiMaster(srPnCert.getPartNumber(), srPnCert.getSupplierNumber(), businessUnits, srPnCert.getSiteCode(), request.isManageSupplierBySiteCode());
        
        String useAsSkipLot = srPnCert.getSkipLotApproved();
        Date currentDate = dateUtils.getCurrentUTCDate();
        if(!riMasterRecords.isEmpty()){
            for(RiMaster riMaster : riMasterRecords){
                riMaster.setUseAsSkipLot(useAsSkipLot);
                Long newRev = (riMaster.getSkipRev() != null)? (riMaster.getSkipRev() + 1) : (0 + 1);
                riMaster.setSkipRev(newRev);
                riMaster.setSkipDateMod(currentDate);
                riMaster.setSkipWhoMod("system");
                riMaster.setSkipFrequency(request.getSkipFrequency());
                riMaster.setQualLotsReq(request.getQualLotsReq());
                riMaster.setOverrideDays(request.getOverrideDays());
                itemDao.updateRiMaster(riMaster);
            }
        }
    }
     
    private void updateGHostVendorProcess(SupplierPartCertificationDTO srPnCert, SupplierPartCertificationListDTO request) throws SQLException{                        
        //get record from G_HOST_VENDOR_PNCERT for associated supplier, siteCode, part Number, BU and Host organization
            //create new record in G_HOST_VENDOR_PNCERT if doesn't exist
	    //If record already exist than updateRelation TRANSTAT = 'R', R_STATUS = 'A', CHANGE_DATE and CERTIFICATION_FLAG.
            
        if(request != null) {}
        GHostVendorPncert gHostVendorPnCert = partCertificationsDAO.getGHostVendorPnCert(srPnCert.getSupplierNumber(), srPnCert.getPartNumber(), srPnCert.getBusinessUnit(), srPnCert.getSiteCode(), srPnCert.getHostOrganization());
        if(gHostVendorPnCert == null){
            gHostVendorPnCert = new GHostVendorPncert();
            gHostVendorPnCert.setVNumber(srPnCert.getSupplierNumber());
        }
        BeanUtils.copyProperties(srPnCert, gHostVendorPnCert);
        gHostVendorPnCert.setChangeDate(dateUtils.getCurrentUTCDate());
        gHostVendorPnCert.setRStatus("A"); 
        gHostVendorPnCert.setTranstat("R");
        partCertificationsDAO.updateGHostVendorPnCert(gHostVendorPnCert);
    }
     
    private void updateSrPnCert(SrPnCert srPnCert, SupplierPartCertificationListDTO request) throws SQLException{
        srPnCert.setChangeDate(dateUtils.getCurrentUTCDate());
        srPnCert.setBusinessUnit(StringHelper.isNullorEmpty(srPnCert.getBusinessUnit())? request.getBusinessUnit() : srPnCert.getBusinessUnit());
        srPnCert.setLoginId(request.getLoginId());
    }
     
    private void updatePnCertComments(SupplierPartCertificationDTO pnCert) {
        if(pnCert.isCommentTextChanged()){
            pnCert.setPnCertMtsn(memoService.saveMemo("G", pnCert.getBusinessUnit(), pnCert.getCommentText(), pnCert.getPnCertMtsn()));  
        }
    }
    
    public SrPnCertParamsResponseDTO getPnCertParams(SrCategoryRequestDTO request){
        SrPnCertParamsResponseDTO response = new SrPnCertParamsResponseDTO();
        SrSetup srSetup = srSetupDao.getActiveCategory(request.getSupplierCategory(), request.getBusinessUnit());
        GVendorSurvey gVendorSurvey = gVendorSurveyDao.getGVendorSurvey(request.getSupplierNumber(), request.getSiteCode(), request.getBusinessUnit(), request.isManageSupplierBySiteCode(), userInfo.getDefaultSiteCode());
        if(srSetup != null){
            response.setUseInSkipLot(srSetup.getUseInSkipLot());
            response.setQualLotsReq(srSetup.getQualLotsReq());
            response.setSkipFrequency(srSetup.getSkipFrequency());
            response.setOverrideDays(srSetup.getOverrideDays());
        }
        if(gVendorSurvey != null){
            response.setSkipLotUseSupplier(gVendorSurvey.getSkipLotUseSupplier());
        }
        return response;
    }
}
