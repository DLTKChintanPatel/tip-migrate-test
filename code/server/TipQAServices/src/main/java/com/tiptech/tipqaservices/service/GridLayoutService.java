//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GridLayoutDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.GetGridLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.GridConfigListDTO;
import com.tiptech.tipqaservices.dto.GridConfigUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GridLayoutDTO;
import com.tiptech.tipqaservices.dto.SetGridLayoutResponseDTO;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "GridLayoutService")
@Scope("singleton")
public class GridLayoutService {
    
    @Autowired
    private GridLayoutDAO gridLayoutDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    public GridLayoutDTO getGridLayout(GetGridLayoutRequestDTO getGridLayoutRequestDTO) throws Exception{
        String loginId = getGridLayoutRequestDTO.getLoginId();
        String moduleId = getGridLayoutRequestDTO.getModuleId();
        String screenName = getGridLayoutRequestDTO.getScreenName();
        String configName = getGridLayoutRequestDTO.getConfigName();
        GUserSettings gUserSettings = gridLayoutDAO.getGUserSettings(loginId, screenName, configName);
        GridLayoutDTO response = new GridLayoutDTO(gUserSettings);
        return response;
    }
    
    public GridLayoutDTO getSplitterSettings(GetGridLayoutRequestDTO getGridLayoutRequestDTO) throws Exception{
        String loginId = getGridLayoutRequestDTO.getLoginId();
        String moduleId = getGridLayoutRequestDTO.getModuleId();
        String screenName = getGridLayoutRequestDTO.getScreenName();
        String configName = getGridLayoutRequestDTO.getConfigName();
        GUserSettings gUserSettings = gridLayoutDAO.getGUserSplitterSettings(loginId, screenName, configName);
        GridLayoutDTO response = new GridLayoutDTO(gUserSettings);
        return response;
    }
    
    public SetGridLayoutResponseDTO setGridLayout(GridLayoutDTO gridLayoutDTO) throws Exception{
        String loginId = gridLayoutDTO.getLoginId();
        String screenName = gridLayoutDTO.getScreenName();
        String configName = gridLayoutDTO.getConfigName();
        String ldata = gridLayoutDTO.getLdata();
        boolean isPublic = false;
        boolean success = gridLayoutDAO.updateGUserSettings(loginId, screenName, configName, ldata, isPublic);
        SetGridLayoutResponseDTO setGridLayoutResponseDTO = new SetGridLayoutResponseDTO();
        setGridLayoutResponseDTO.setSuccess(success);
        return setGridLayoutResponseDTO;
    }
    
    public SetGridLayoutResponseDTO setSplitterSettings(GridLayoutDTO gridLayoutDTO) throws Exception{
        String loginId = gridLayoutDTO.getLoginId();
        String screenName = gridLayoutDTO.getScreenName();
        String configName = gridLayoutDTO.getConfigName();
        String ldata = gridLayoutDTO.getLdata();
        boolean isPublic = false;
        boolean success = gridLayoutDAO.updateGUserSplitterSettings(loginId, screenName, configName, ldata, isPublic);
        SetGridLayoutResponseDTO setGridLayoutResponseDTO = new SetGridLayoutResponseDTO();
        setGridLayoutResponseDTO.setSuccess(success);
        return setGridLayoutResponseDTO;
    }
    
    public GridConfigListDTO getGridConfigList(GetGridLayoutRequestDTO getGridLayoutRequestDTO) throws Exception{
        GridConfigListDTO gridConfigs = new GridConfigListDTO();
        List<GridConfigDTO> gridConfigList = new ArrayList<>();
        String loginId = getGridLayoutRequestDTO.getLoginId();
        String screenName = getGridLayoutRequestDTO.getScreenName();
        
        //Get private grid configs
        List<GUserSettings> gUserSettings = gridLayoutDAO.getPrivateGridConfigs(loginId, screenName);
        for(GUserSettings configs: gUserSettings){
            GridConfigDTO config = new GridConfigDTO(configs);
            gridConfigList.add(config);
        }
        
        //Get public grid configs
        List<AcSecurityGroup> securityGroupList = securityDAO.getSecurityGroups(loginId, getGridLayoutRequestDTO.getBusinessUnit());
        List<Long> secGroupPks = securityGroupList.stream().map(AcSecurityGroup::getAcSecurityGroupPk).collect(Collectors.toList());
        List<GUserSettings> publicGridSettings = gridLayoutDAO.getPublicGridConfigs(secGroupPks, screenName);
        for(GUserSettings configs: publicGridSettings){
            GridConfigDTO config = new GridConfigDTO(configs);
            config.setIsPublic(Boolean.TRUE);
            config.setSecurityGroups(gridLayoutDAO.getUserSettingsToSecGrpRel(configs.getGUserSettingsPk())); 
            gridConfigList.add(config);
        }
        gridConfigs.setGridConfigs(gridConfigList); 
        return gridConfigs;
    }
    
    public GridConfigDeleteResponseDTO deleteGridConfig(GridConfigDeleteRequestDTO request){
        GridConfigDeleteResponseDTO response = new GridConfigDeleteResponseDTO();
        //Delete security group relation from AC_ID_SECGRP_REL
        gridLayoutDAO.deleteGridConfigRel(request.getgUserSettingsPk(), null);
        //Delete from G_USER_SETTINGS
        boolean success = gridLayoutDAO.deleteGridConfig(request.getgUserSettingsPk());
        response.setSuccess(success); 
        return response;
    }
    
     public GridConfigUpdateResponseDTO updateGridConfig(GridConfigDTO request) throws Exception{
        String loginId = request.getLoginId();
        String screenName = request.getScreenName();
        String configName = request.getConfigName();
        String ldata = request.getLdata();
        List<String> securityGroups = request.getSecurityGroups();
        //If private grid then just update G_USER_SETTINGS
        boolean success = gridLayoutDAO.updateGUserSettings(loginId, screenName, configName, ldata, request.getIsPublic());
        GridConfigUpdateResponseDTO response = new GridConfigUpdateResponseDTO();
        
        //If public grid then update G_USER_SETTINGS_TO_SECURITY
        if(success){
            GUserSettings gUserSettings = gridLayoutDAO.getGUserSettings(loginId, screenName, configName);
                        
            if(request.getgUserSettingsPk() == 0 && request.getIsPublic()){
                List<AcSecurityGroup> publicGridSecurityGroups = securityDAO.getSecurityGroupsByNames(securityGroups, request.getBusinessUnit());
                List<Long> secGroupPks = publicGridSecurityGroups.stream().map(AcSecurityGroup::getAcSecurityGroupPk).collect(Collectors.toList());
                //HashSet<Long> secGroupPkssd = publicGridSecurityGroups.stream().map(AcSecurityGroup::getAcSecurityGroupPk).collect(Collectors.toCollection(HashSet::new));

                //Insert relation for new public grid config
                for(Long secGroupPk: secGroupPks){
                    gridLayoutDAO.createPublicConfigRel(gUserSettings.getGUserSettingsPk(), secGroupPk);
                }
            }else{
                if(!request.getIsPublic()){
                    //Delete all relations if grid is not public
                    gridLayoutDAO.deleteGridConfigRel(gUserSettings.getGUserSettingsPk(), null);
                }else{
                    //Delete relation if security group not found in request but exist in database
                    HashMap<Long, String> gridConfigSecGroupsFromDb = gridLayoutDAO.getUserSettingsToSecGrpRelMap(gUserSettings.getGUserSettingsPk());
                    if(gridConfigSecGroupsFromDb.size() > 0){
                        for(Map.Entry<Long, String> entry : gridConfigSecGroupsFromDb.entrySet()) {
                            Long secGroupPkFromDb = entry.getKey();
                            String secGroupFromDb = entry.getValue();

                            boolean found = false;
                            for(int i = 0; i < securityGroups.size() && !found; i++) {
                                found = securityGroups.get(i).equals(secGroupFromDb);
                            }
                            if (!found) {
                                try {
                                    gridLayoutDAO.deleteGridConfigRel(gUserSettings.getGUserSettingsPk(), secGroupPkFromDb);
                                } catch (Exception ex) {
                                    Logger.getLogger(CorrectiveActionService.class.getName()).log(Level.SEVERE, null, ex);
                                }
                            }
                        }
                    }
                    List<AcSecurityGroup> publicGridSecurityGroups = securityDAO.getSecurityGroupsByNames(securityGroups, request.getBusinessUnit());
                    //Insert relation if security group found in request but doesn't exist in database
                    for(AcSecurityGroup secGroup : publicGridSecurityGroups){
                        if(!gridConfigSecGroupsFromDb.containsValue(secGroup.getSecurityGroup())){
                            gridLayoutDAO.createPublicConfigRel(gUserSettings.getGUserSettingsPk(), secGroup.getAcSecurityGroupPk());
                        }
                    }
                }
            }
            response.setgUserSettingsPk(gUserSettings.getGUserSettingsPk());
        }
        response.setSuccess(success);
        return response;
    }
}
