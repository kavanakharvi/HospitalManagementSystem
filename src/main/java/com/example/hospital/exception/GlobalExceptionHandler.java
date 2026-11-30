package com.example.hospital.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(PatientNotFoundException.class)
    public ResponseEntity<Map<String,Object>> notFound(PatientNotFoundException ex) { return response(HttpStatus.NOT_FOUND,ex.getMessage()); }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String,Object>> validation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream().map(e -> e.getField()+": "+e.getDefaultMessage()).distinct().reduce((a,b)->a+"; "+b).orElse("Invalid input");
        return response(HttpStatus.BAD_REQUEST,message);
    }
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String,Object>> badRequest(IllegalArgumentException ex) { return response(HttpStatus.BAD_REQUEST,ex.getMessage()); }
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String,Object>> general(Exception ex) { return response(HttpStatus.INTERNAL_SERVER_ERROR,"Unexpected server error."); }
    private ResponseEntity<Map<String,Object>> response(HttpStatus status,String message) {
        Map<String,Object> body = new LinkedHashMap<>(); body.put("timestamp", LocalDateTime.now()); body.put("status",status.value()); body.put("error",status.getReasonPhrase()); body.put("message",message);
        return ResponseEntity.status(status).body(body);
    }
}
