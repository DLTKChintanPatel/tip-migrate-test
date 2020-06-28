// LINT_TAG A98979442EDBA31EFE57B941AB6E8AEF2FD01830F82A4722FB08A31A5C86D61F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class EndUsePartModelUpdateResponseDTO extends BaseDTO {
  private GModelNumber endUsePartModel;

  public GModelNumber getEndUsePartModel() {
    return endUsePartModel;
  }

  public void setEndUsePartModel(GModelNumber endUsePartModel) {
    this.endUsePartModel = endUsePartModel;
  }
}
