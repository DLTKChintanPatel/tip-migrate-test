// LINT_TAG E6888915873780E2AFC9336A38B6564C4EB20B01C4E38F5CBB4223F255F305D8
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
