//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindApprGrpResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindPersonResponseDTO;
import java.util.List;

public class FindPersonOrApprGrpResponseDTO extends BaseDTO{
    
    private int searchItem;
    private List<FindPersonResponseDTO> findPersonResponse;
    private List<FindApprGrpResponseDTO> findApprGrpResponse;

    public int getSearchItem() {
        return searchItem;
    }

    public void setSearchItem(int searchItem) {
        this.searchItem = searchItem;
    }

    public List<FindPersonResponseDTO> getFindPersonResponse() {
        return findPersonResponse;
    }

    public void setFindPersonResponse(List<FindPersonResponseDTO> findPersonResponse) {
        this.findPersonResponse = findPersonResponse;
    }

    public List<FindApprGrpResponseDTO> getFindApprGrpResponse() {
        return findApprGrpResponse;
    }

    public void setFindApprGrpResponse(List<FindApprGrpResponseDTO> findApprGrpResponse) {
        this.findApprGrpResponse = findApprGrpResponse;
    }
}
