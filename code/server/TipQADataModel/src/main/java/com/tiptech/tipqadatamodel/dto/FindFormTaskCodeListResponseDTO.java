
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class FindFormTaskCodeListResponseDTO extends BaseDTO{
    
    private List<NcTaskCodeDTO> taskCodeList;

    public List<NcTaskCodeDTO> getTaskCodeList() {
        return taskCodeList;
    }

    public void setTaskCodeList(List<NcTaskCodeDTO> taskCodeList) {
        this.taskCodeList = taskCodeList;
    }
    
}
