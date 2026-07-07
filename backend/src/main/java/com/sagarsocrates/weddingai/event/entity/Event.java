package com.sagarsocrates.weddingai.event.entity;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.common.enums.EventType;
import com.sagarsocrates.weddingai.invitation.entity.InvitationEvent;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "events")
public class Event extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "wedding_id", nullable = false)
	private Wedding wedding;

	@Column(nullable = false)
	private String name;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private EventType eventType;

	@Column(nullable = false)
	private Instant startDateTime;

	private Instant endDateTime;

	@Column(nullable = false)
	private String venueName;

	private String venueAddress;

	private String googleMapsUrl;

	@Lob
	private String description;

	private String dressCode;

	@Column(nullable = false)
	private Integer displayOrder;

	@OneToMany(mappedBy = "event", fetch = FetchType.LAZY)
	private Set<InvitationEvent> invitationEvents = new HashSet<>();
}
