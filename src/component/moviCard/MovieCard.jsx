import React, { useState } from "react";
import "./MovieCard.css";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function MovieCard({ movie }) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant={movie.title} src={movie.poster} />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>

        <Card.Subtitle className="text-">{movie.year}</Card.Subtitle>
      </Card.Body>
    </Card>
  );

}
