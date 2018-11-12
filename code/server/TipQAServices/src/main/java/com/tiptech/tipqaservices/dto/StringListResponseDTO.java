// LINT_TAG B8122263B851F762B81ED451AF86F20E39C0D3EAE6414BD2F653E08BB3EF1E45
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class StringListResponseDTO extends BaseDTO {

    private List<String> list;

    public StringListResponseDTO() {
    }

    public List<String> getList() {
        return list;
    }

    public void setList(List<String> list) {
        this.list = list;
    }

}
