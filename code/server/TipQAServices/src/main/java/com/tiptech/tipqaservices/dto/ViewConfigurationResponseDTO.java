//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ViewConfigurationDTO;
import java.util.List;

public class ViewConfigurationResponseDTO extends BaseDTO{
    
    private List<ViewConfigurationDTO> viewConfigurationList;

    public List<ViewConfigurationDTO> getViewConfigurationList() {
        return viewConfigurationList;
    }

    public void setViewConfigurationList(List<ViewConfigurationDTO> viewConfigurationList) {
        this.viewConfigurationList = viewConfigurationList;
    }
}
