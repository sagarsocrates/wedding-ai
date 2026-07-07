package com.sagarsocrates.weddingai.wedding.entity;

import java.util.HashSet;
import java.util.Set;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.event.entity.Event;
import com.sagarsocrates.weddingai.guest.entity.Guest;
import com.sagarsocrates.weddingai.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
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
@Table(name = "weddings")
public class Wedding extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@Column(nullable = false)
	private String brideName;

	@Column(nullable = false)
	private String groomName;

	@Column(nullable = false, unique = true)
	private String slug;

	@OneToMany(mappedBy = "wedding", fetch = FetchType.LAZY)
	private Set<Event> events = new HashSet<>();

	@OneToMany(mappedBy = "wedding", fetch = FetchType.LAZY)
	private Set<Guest> guests = new HashSet<>();
}
