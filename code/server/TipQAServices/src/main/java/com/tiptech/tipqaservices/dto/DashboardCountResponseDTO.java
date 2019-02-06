// LINT_TAG F1530B69513C363AAF55415B308BBCC7B8E453180274EF17745F0574E6D66119
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DashboardActionCountDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class DashboardCountResponseDTO extends BaseDTO {

    private List<DashboardActionCountDTO> records;

    public DashboardCountResponseDTO() {
    }

    public List<DashboardActionCountDTO> getRecords() {
        return records;
    }

    public void setRecords(List<DashboardActionCountDTO> records) {
        this.records = records;
    }

}
