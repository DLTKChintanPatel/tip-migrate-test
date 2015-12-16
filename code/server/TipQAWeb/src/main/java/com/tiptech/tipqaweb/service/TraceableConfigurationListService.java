//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.TraceableConfigurationListDAO;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupResponseDTO;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TraceableConfigurationListService {

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    SecurityDAO securityDAO;

    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(TraceableConfigurationListRequestDTO request) throws Exception {
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty parameters.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if ("".equals(masterBusinessUnit)) {
            masterBusinessUnit = null;
        }
        if ("".equals(orderNum)) {
            orderNum = null;
        }
        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null) {
            for (int i = 0; i < serialsList.size(); i++) {
                if (i < serialsList.size() - 1) {
                    serials = serials + "'" + serialsList.get(i) + "', ";
                } else {
                    serials = serials + "'" + serialsList.get(i) + "'";
                }
            }
        } else {
            serials = null;
        }
        TraceableConfigurationListResponseDTO response = new TraceableConfigurationListResponseDTO();
        response.setTCList(traceableConfigurationListDAO.getTraceableConfigurationList(businessUnit, masterBusinessUnit, orderNum, serials));
        return response;
    }

    public TraceableConfigurationSetupResponseDTO getTraceableConfigurationSetup(TraceableConfigurationSetupRequestDTO reqDTO) {
        TraceableConfigurationSetupResponseDTO respDTO = new TraceableConfigurationSetupResponseDTO();
        SnSetup snSetup = itemDAO.getSnSetup(reqDTO.getBusinessUnit());
        respDTO.setLockULConfgCmnt(snSetup.getLockUlConfgCmnt());
        respDTO.setSubstWorkOrder(snSetup.getSubstWorkOrder());

        List securityGroupList = new ArrayList(reqDTO.getSecurityGroupMap().values());
        respDTO = setSecurityFlags(securityGroupList, reqDTO, respDTO);

        return respDTO;
    }

    private TraceableConfigurationSetupResponseDTO setSecurityFlags(List securityGroupList, TraceableConfigurationSetupRequestDTO reqDTO, TraceableConfigurationSetupResponseDTO respDTO) {
        List<SnPwadmin> snPwadminList = securityDAO.getSnPwadminList(securityGroupList, reqDTO.getBusinessUnit());
        respDTO.setAllowChangeNontraceFields("F");
        respDTO.setAllowLowerConfigInsert("F");
        respDTO.setAllowConfigComplete("F");
        respDTO.setAllowDeviceApprConfig("F");
        respDTO.setAllowDevhistPriorConfig("F");

        for (SnPwadmin snPwadmin : snPwadminList) {
            if ("T".equals(snPwadmin.getAllowChangeNontraceFields())) {
                respDTO.setAllowChangeNontraceFields("T");
            }
            if ("T".equals(snPwadmin.getAllowLowerConfigInsert())) {
                respDTO.setAllowLowerConfigInsert("T");
            }
            if ("T".equals(snPwadmin.getAllowConfigComplete())) {
                respDTO.setAllowConfigComplete("T");
            }
            if ("T".equals(snPwadmin.getAllowDeviceApprConfig())) {
                respDTO.setAllowDeviceApprConfig("T");
            }
            if ("T".equals(snPwadmin.getAllowDevhistPriorConfig())) {
                respDTO.setAllowDevhistPriorConfig("T");
            }
            if ("T".equals(snPwadmin.getLowerConfigDel())) {
                respDTO.setLowerConfigDel("T");
            }
        }
        return respDTO;
    }
/*
    public List<TraceableConfigurationGetResponseDTO> getTraceableConfiguration(TraceableConfigurationGetRequestDTO requestDTO) {
        List<SnUpperLevel> snUpperLevelList = itemDAO.getSnUpperLevelList(requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), requestDTO.getSerialNumber(), requestDTO.getTraceBySerialNumber(), requestDTO.getWorkOrder(), requestDTO.getSubstWorkOrder());
        List<TraceableConfigurationGetResponseDTO> responseDTOList = new ArrayList(snUpperLevelList == null ? 1 : snUpperLevelList.size());
        if (snUpperLevelList != null && snUpperLevelList.size() > 0) {
            for (SnUpperLevel snUpperLevel : snUpperLevelList) {
                TraceableConfigurationGetResponseDTO responseDTO = new TraceableConfigurationGetResponseDTO();
                BeanUtils.copyProperties(responseDTO, snUpperLevel);
                responseDTOList.add(responseDTO);
            }
        } else {
            TraceableConfigurationGetResponseDTO responseDTO = new TraceableConfigurationGetResponseDTO();
            BeanUtils.copyProperties(responseDTO, requestDTO);
            responseDTOList.add(responseDTO);
        }
        
        responseDTOList = loadLowerLevel(responseDTOList);

        return responseDTOList;
    }
    */
    /*
    private List<TraceableConfigurationGetResponseDTO> loadLowerLevel(List<TraceableConfigurationGetResponseDTO> responseDTOList) {
        
    }
    */
}
