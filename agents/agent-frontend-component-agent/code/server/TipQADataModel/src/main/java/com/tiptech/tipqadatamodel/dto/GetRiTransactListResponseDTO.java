// LINT_TAG 2245DBE2BE659F2B9F6A9AC3D9EFF8F97839ED5B37C3646C99FDDE9571955554
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;

import java.util.List;

public class GetRiTransactListResponseDTO extends BaseDTO {

    private List<RiTransact> riTransactList;

    public GetRiTransactListResponseDTO() {
    }

    public List<RiTransact> getRiTransactList() {
        return riTransactList;
    }

    public void setRiTransactList(List<RiTransact> riTransactList) {
        this.riTransactList = riTransactList;
    }

}
