// LINT_TAG DD1D71C6437CDD6F907B6314F1B6E116A7CE519B743A3CB7F70CF9DD836E6E8A
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.QIFResourceInput;
import org.w3c.dom.ls.LSInput;
import org.w3c.dom.ls.LSResourceResolver;
import java.io.InputStream;

public abstract class QIFResourceResolver implements LSResourceResolver {

    public LSInput resolverResource(String type, String namespaceURI, String publicId, String systemId, String baseURI) {
        InputStream resourceAsStream = this.getClass().getClassLoader()
                .getResourceAsStream(systemId);
        return new QIFResourceInput(publicId, systemId, resourceAsStream);
    }
}
