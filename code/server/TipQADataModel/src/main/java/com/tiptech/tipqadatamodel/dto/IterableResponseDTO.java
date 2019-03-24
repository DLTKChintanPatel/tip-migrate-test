package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.EnumTypes;

public class IterableResponseDTO<T> extends BaseDTO {
    @JsonProperty(value = "data")
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    private T data;

    public IterableResponseDTO(T enumerable) {
        this.setData(enumerable);
        this.setMessage(null);
        this.setMessageType(null);
    }

    public IterableResponseDTO(Exception e) {
        this.setMessage(e.getMessage());
        this.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}
