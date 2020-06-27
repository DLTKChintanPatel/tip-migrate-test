// LINT_TAG C517AE84ED23CB01129E6D0EC18423A4D759F794E01BF051C78AF6770909315E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EndUsePartModelUpdateRequestDTO extends BaseRequestDTO {
  private GModelNumber endUsePartModel;
  private boolean isNew;
  private String commentText;
  private boolean commentEdited;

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

  public String getCommentText() {
    return commentText;
  }

  public void setCommentText(String commentText) {
    this.commentText = commentText;
  }

  public boolean isCommentEdited() {
    return commentEdited;
  }

  public void setCommentEdited(boolean commentEdited) {
    this.commentEdited = commentEdited;
  }
}
