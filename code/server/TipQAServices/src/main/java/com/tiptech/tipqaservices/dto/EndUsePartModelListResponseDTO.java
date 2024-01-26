// LINT_TAG FA1828087D461E4F2C20BF7EA6E627CAC635AABC97375755E2536B3488C2FA55
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class EndUsePartModelListResponseDTO extends BaseDTO {
  private List<GModelNumber> endUsePartModelList;

  public List<GModelNumber> getEndUsePartModelList() {
    return endUsePartModelList;
  }

  public void setEndUsePartModelList(List<GModelNumber> endUsePartModelList) {
    this.endUsePartModelList = endUsePartModelList;
  }
}
