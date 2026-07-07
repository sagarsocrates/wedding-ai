package com.sagarsocrates.weddingai.invitation.entity;

import java.io.Serializable;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
@Embeddable
public class InvitationEventId implements Serializable {

    @Column(name = "invitation_id", nullable = false)
    private UUID invitationId;

    @Column(name = "event_id", nullable = false)
    private UUID eventId;
}