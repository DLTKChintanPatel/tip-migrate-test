//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GridLayoutDAO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.GetGridLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.GridLayoutDTO;
import com.tiptech.tipqaservices.dto.SetGridLayoutResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "GridLayoutService")
@Scope("singleton")
public class GridLayoutService {
    
    @Autowired
    private GridLayoutDAO gridLayoutDAO;
    
    public GridLayoutDTO getGridLayout(GetGridLayoutRequestDTO getGridLayoutRequestDTO) throws Exception{
        if (isNull(getGridLayoutRequestDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(getGridLayoutRequestDTO, GetGridLayoutRequestDTO.class));
        }
        String loginId = getGridLayoutRequestDTO.getLoginId();
        String moduleId = getGridLayoutRequestDTO.getModuleId();
        String screenName = getGridLayoutRequestDTO.getScreenName();
        GUserSettings gUserSettings = gridLayoutDAO.getGUserSettings(loginId, moduleId, screenName);
        GridLayoutDTO response = new GridLayoutDTO(gUserSettings);
        return response;
    }
    
    public SetGridLayoutResponseDTO setGridLayout(GridLayoutDTO gridLayoutDTO) throws Exception{
        if (isNull(gridLayoutDTO)){
            throw new IllegalArgumentException(DebugUtility.objToString(gridLayoutDTO, GridLayoutDTO.class));
        }
        String loginId = gridLayoutDTO.getLoginId();
        String moduleId = gridLayoutDTO.getModuleId();
        String screenName = gridLayoutDTO.getScreenName();
        String ldata = gridLayoutDTO.getLdata();
        boolean success = gridLayoutDAO.updateGUserSettings(loginId, moduleId, screenName, ldata);
        SetGridLayoutResponseDTO setGridLayoutResponseDTO = new SetGridLayoutResponseDTO();
        setGridLayoutResponseDTO.setSuccess(success);
        return setGridLayoutResponseDTO;
    }
}
