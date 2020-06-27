// LINT_TAG 8441D1B8B7264C71AD1A0654C79C2724A812650F68FBD69D94E687C08AD2C3D3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EndUsePartModelUpdateRequestDTO extends BaseRequestDTO {
  private GModelNumber endUsePartModel;
  private boolean isNew;

  public GModelNumber getEndUsePartModel() {
    return endUsePartModel;
  }

  public void setEndUsePartModel(GModelNumber endUsePartModel) {
    this.endUsePartModel = endUsePartModel;
  }

  public boolean isIsNew() {
    return isNew;
  }

  public void setIsNew(boolean aNew) {
    isNew = aNew;
  }
}
