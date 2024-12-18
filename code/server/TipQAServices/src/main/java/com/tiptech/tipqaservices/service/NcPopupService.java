// LINT_TAG F9B6D8BB0968E44B74CC18F01B03A9564859C10A6D066FCC1B48AAA9D69E3336
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDllFormsDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NcTracePopupDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.NcCostPopup;
import com.tiptech.tipqadatamodel.domain.NcTracePopupHeader;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcCostPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCostPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcPopup75ResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcTracePopupDetailInfoDTO;
import com.tiptech.tipqadatamodel.dto.Popup75InfoObjDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GDllFormsRequestDTO;
import com.tiptech.tipqaservices.dto.GDllFormsResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcPopup75DetailDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NcPopup75DetailDataSaveResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Service(value = "NcPopupService")
@Scope("singleton")
public class NcPopupService {
    
    @Autowired
    private NcTracePopupDAO ncTracePopupDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private GDllFormsDAO gDllFormsDAO;
    
    public NcPopup75ResponseDTO getNcPopup75Data(NcBaseDTO request) throws SQLException{
        NcPopup75ResponseDTO response = new NcPopup75ResponseDTO();
        Popup75InfoObjDTO popup75info =  new Popup75InfoObjDTO();
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        GDllForms gDllForms = gDllFormsDAO.getGDllFromsRecord(Collections.singletonList(75L), request.getBusinessUnit(), "NC").get(0);
        NcTracePopupHeader ncTracePopupHeader = ncTracePopupDAO.getNcTracePopupHeader(request.getNcsn(), request.getBusinessUnit());
        if(isNull(ncTracePopupHeader)){
            ncTracePopupHeader = new NcTracePopupHeader();
            ncTracePopupHeader.setBusinessUnit(request.getBusinessUnit());
            ncTracePopupHeader.setDateModified(dateUtils.getCurrentUTCDate());
            ncTracePopupHeader.setNcTracePopupHeaderPk(0);
            ncTracePopupHeader.setNcsn(request.getNcsn());
            ncTracePopupHeader.setWhoModified(userInfo.getLoginId());
            ncTracePopupDAO.saveObject(ncTracePopupHeader);
            ncTracePopupHeader = ncTracePopupDAO.getNcTracePopupHeader(request.getNcsn(), request.getBusinessUnit());
        }
        if(!isNull(ncRecord)){
            popup75info.setAssemblyWorkOrder(ncRecord.getWorkOrder());
            popup75info.setNcNumber(ncRecord.getNcnumber());
            if(!isNullorEmpty(ncRecord.getNcPn())){
                itemDAO.getPartNumberInfo(ncRecord.getNcPn(), buList, popup75info);
            }
        }
        List<NcTracePopupDetailInfoDTO> popUp75PnList = ncTracePopupDAO.getNcTracePopupDetailInfo(request.getBusinessUnit(), request.getNcsn());
        
        response.setNcTracePopupHeader(ncTracePopupHeader);
        response.setPopup75InfoObj(popup75info);
        response.setPopUp75PnList(popUp75PnList);
        response.setgDllFormsRec(gDllForms);
        return response;
    }
    
    public NcPopup75DetailDataSaveResponseDTO saveUpdateNcPopup75DetailData(NcPopup75DetailDataSaveRequestDTO request) throws Exception {
        NcPopup75DetailDataSaveResponseDTO response = new NcPopup75DetailDataSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getNcTracePopupDetailInfo().size(); i++) {
            if(!request.isIsDeleting()) {
                GItemMaster itemMaster = itemDAO.getItemMaster(request.getNcTracePopupDetailInfo().get(i).getPartNumber(), businessUnits);
                if (!isNull(itemMaster)) {
                    request.getNcTracePopupDetailInfo().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getNcTracePopupDetailInfo().get(i).setWhoModified(userInfo.getLoginId());
                    ncTracePopupDAO.saveOrUpdateNcTracePopupDetail(request.getNcTracePopupDetailInfo().get(i), request.getNcTracePopupDetailInfo().get(i).getNcTracePopupDetailPk() == 0);
                } else {
                    response.setMessage("PLEASE_ENTER_VALID_PART_NUMBER");
                }
            } else {
                ncTracePopupDAO.deleteObject(request.getNcTracePopupDetailInfo().get(i));
            }  
        }
        if(isNullorEmpty(response.getMessage())) {
            List<NcTracePopupDetailInfoDTO> popUp75PnList = ncTracePopupDAO.getNcTracePopupDetailInfo(request.getBusinessUnit(), request.getNcsn());
            response.setPopUp75PnList(popUp75PnList);
        }
        return response;
    }

    public NcCostPopupResponseDTO getNcPopup67Data(NcCostPopupRequestDTO request) throws SQLException{
        NcCostPopupResponseDTO response = new NcCostPopupResponseDTO();
        GDllForms gDllForms = gDllFormsDAO.getGDllFromsRecord(Collections.singletonList(67L), request.getBusinessUnit(), "NC").get(0);
        NcCostPopup ncCostPopupData = ncTracePopupDAO.getNcCostPopupData(request.getNcsn(),request.getNcLetter(), request.getLineNumber(), request.getBusinessUnit());
        if(isNull(ncCostPopupData)){
            NclineD ncLineD = nonconformanceDAO.getNclineD(request.getNcsn(), request.getBusinessUnit(), request.getNcLetter(), request.getLineNumber());
            if(ncLineD != null) {
                ncCostPopupData = new NcCostPopup();
                ncCostPopupData.setBusinessUnit(request.getBusinessUnit());
                ncCostPopupData.setNcsn(request.getNcsn());
                ncCostPopupData.setNcLetter(request.getNcLetter());
                ncCostPopupData.setLineNumber(request.getLineNumber());
                if(StringHelper.isNullorEmpty(ncLineD.getDisposition())) {
                    ncCostPopupData.setScrapRejectTotalUnits(BigDecimal.ZERO);
                } else {
                    List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
                    GDispCodes gDispositionCode = dispositionCodesDAO.getActiveDisposition(ncLineD.getDisposition(), businessUnitList);
                    if(gDispositionCode != null && ("S".equals(gDispositionCode.getMrpDisCode()) || "R".equals(gDispositionCode.getMrpDisCode()))) {
                        ncCostPopupData.setScrapRejectTotalUnits(ncLineD.getLineQty());
                    } else {
                        ncCostPopupData.setScrapRejectTotalUnits(BigDecimal.ZERO);
                    }
                    ncCostPopupData.setScrapRejectDisp(ncLineD.getDisposition());
                }
                ncCostPopupData.setScrapRejectTotalCost(BigDecimal.ZERO);
                ncTracePopupDAO.saveObject(ncCostPopupData);
            }
        }
        response.setNcCostPopup(ncCostPopupData);
        response.setgDllFormsRec(gDllForms);
        return response;
    }

    public BaseDTO updateNcCostPopupData(NcCostPopup objToSave) throws Exception {
        NcPopup75DetailDataSaveResponseDTO response = new NcPopup75DetailDataSaveResponseDTO();
        ncTracePopupDAO.saveOrUpdate(objToSave);
        return response;
    }
    
    public GDllFormsResponseDTO getGDllFormsRecords(GDllFormsRequestDTO request){
        GDllFormsResponseDTO response = new GDllFormsResponseDTO();
        List<GDllForms> gDllForms = new ArrayList<>();
        GDllForms defaultRec = new GDllForms();
        defaultRec.setFormDesc("<None>");
        defaultRec.setModule(request.getModule());
        defaultRec.setDllFormSn(0);
        defaultRec.setFormId(0);
        defaultRec.setGDllFormsPk(0);
        List<GDllForms> recordList = gDllFormsDAO.getGDllFromsRecord(request.getDllFormSnList(), request.getBusinessUnit(), request.getModule());
        gDllForms.add(defaultRec);
        if (!ListUtils.isListNullOrEmpty(recordList)) {
            gDllForms.addAll(recordList);
        }
        response.setgDllFormsList(gDllForms);
        return response;
    }
}
