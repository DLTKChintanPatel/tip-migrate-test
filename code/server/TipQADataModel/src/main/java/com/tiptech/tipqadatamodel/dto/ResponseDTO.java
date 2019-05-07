// LINT_TAG 304BA43B8488B9EACB34ACA38F8292E57FAC88BF42B4990CFC3C854E4D9D4B56
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import lombok.NoArgsConstructor;

@NoArgsConstructor
public class ResponseDTO<T> extends BaseDTO {
    @JsonProperty(value = "data")
    private T data;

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
