package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 * @author Noah Ratzburg
 */
public class NonconformListByWorkorderResponseDTO extends BaseDTO {
    private List<Nonconform> ncList;

    public List<Nonconform> getNcList() {
        return ncList;
    }

    public void setNcList(List<Nonconform> ncList) {
        this.ncList = ncList;
    }
}
