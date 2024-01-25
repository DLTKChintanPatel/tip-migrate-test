// LINT_TAG E13CB8EED50ED5F34D9FDB7F8C493EE9387EA1EAF71DD2124594256365CC6AD7
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EndUsePartModelUpdateRequestDTO extends BaseRequestDTO {
  private GModelNumber endUsePartModel;
  private boolean isNew;
  private String commentText;
  private boolean commentEdited;
  @JsonProperty("isReactivating")
  private boolean isReactivating;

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

  public boolean isReactivating() {
    return isReactivating;
  }

  public void setReactivating(boolean reactivating) {
    this.isReactivating = reactivating;
  }
}
