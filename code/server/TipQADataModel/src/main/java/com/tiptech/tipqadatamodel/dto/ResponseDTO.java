// LINT_TAG C67B6DC5BFE87E4CA49D52C851A364BBE97F6B1913033BFA7150D226AF102D73
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.EnumTypes;

public class ResponseDTO<T> extends BaseDTO {
    @JsonProperty(value = "data")
    private T data;

    public ResponseDTO() {

    }

    public ResponseDTO(T data) {
        this.setData(data);
        this.setMessage(null);
        this.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
    }

    public ResponseDTO(Exception e) {
        this.setMessage(e.getMessage());
        this.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
    }

    public ResponseDTO(Error e) {
        this.setMessage(e.getMessage());
        this.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
    }

    public T getData() {
        return data;
    }

    public void setData(T d) {
        this.data = d;
    }
}
