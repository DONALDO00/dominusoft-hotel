import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Table, Button, Form, Alert, Card } from 'react-bootstrap';
import api from '../services/api';

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchData = async () => {
    try {
      const [bookingsRes, contactsRes] = await Promise.all([
        api.get('/api/bookings'),
        api.get('/api/contacts')
      ]);
      setBookings(bookingsRes.data);
      setContacts(contactsRes.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load admin data.');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBookingChange = (e) => {
    setSelectedBooking({
      ...selectedBooking,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectBooking = (booking) => {
    setSelectedBooking({
      ...booking,
      checkIn: booking.checkIn ? booking.checkIn.substring(0, 10) : '',
      checkOut: booking.checkOut ? booking.checkOut.substring(0, 10) : ''
    });
    setSuccess('');
    setError('');
  };

  const handleUpdateBooking = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;

    try {
      const payload = {
        fullName: selectedBooking.fullName,
        phone: selectedBooking.phone,
        roomType: selectedBooking.roomType,
        checkIn: new Date(selectedBooking.checkIn),
        checkOut: new Date(selectedBooking.checkOut),
        notes: selectedBooking.notes
      };
      await api.put(`/api/bookings/${selectedBooking._id}`, payload);
      setSuccess('Booking updated successfully.');
      setSelectedBooking(null);
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update booking.');
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await api.delete(`/api/bookings/${id}`);
      setSuccess('Booking deleted successfully.');
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete booking.');
    }
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await api.delete(`/api/contacts/${id}`);
      setSuccess('Contact message deleted successfully.');
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete contact message.');
    }
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4">Admin Panel</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Row>
        <Col md={7} className="mb-4">
          <Card>
            <Card.Body>
              <h4 className="mb-3">All Bookings</h4>
              <Table striped bordered hover responsive size="sm">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Full Name</th>
                    <th>Room</th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id}>
                      <td>{b.user?.email || 'N/A'}</td>
                      <td>{b.fullName}</td>
                      <td>{b.roomType}</td>
                      <td>{new Date(b.checkIn).toLocaleDateString()}</td>
                      <td>{new Date(b.checkOut).toLocaleDateString()}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="me-2"
                          onClick={() => handleSelectBooking(b)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDeleteBooking(b._id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {bookings.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>

              {selectedBooking && (
                <Card className="mt-3">
                  <Card.Body>
                    <h5 className="mb-3">Edit Booking</h5>
                    <Form onSubmit={handleUpdateBooking}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-2">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="fullName"
                              value={selectedBooking.fullName}
                              onChange={handleBookingChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-2">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control
                              type="text"
                              name="phone"
                              value={selectedBooking.phone}
                              onChange={handleBookingChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={4}>
                          <Form.Group className="mb-2">
                            <Form.Label>Room Type</Form.Label>
                            <Form.Select
                              name="roomType"
                              value={selectedBooking.roomType}
                              onChange={handleBookingChange}
                              required
                            >
                              <option value="single">Single</option>
                              <option value="double">Double</option>
                              <option value="suite">Suite</option>
                              <option value="deluxe">Deluxe</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col md={4}>
                          <Form.Group className="mb-2">
                            <Form.Label>Check-In</Form.Label>
                            <Form.Control
                              type="date"
                              name="checkIn"
                              value={selectedBooking.checkIn}
                              onChange={handleBookingChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={4}>
                          <Form.Group className="mb-2">
                            <Form.Label>Check-Out</Form.Label>
                            <Form.Control
                              type="date"
                              name="checkOut"
                              value={selectedBooking.checkOut}
                              onChange={handleBookingChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group className="mb-2">
                        <Form.Label>Notes</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={2}
                          name="notes"
                          value={selectedBooking.notes || ''}
                          onChange={handleBookingChange}
                        />
                      </Form.Group>
                      <Button type="submit" variant="primary" size="sm" className="me-2">
                        Save Changes
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelectedBooking(null)}
                      >
                        Cancel
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={5}>
          <Card>
            <Card.Body>
              <h4 className="mb-3">Contact Messages</h4>
              <Table striped bordered hover responsive size="sm">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => (
                    <tr key={c._id}>
                      <td>{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.phone}</td>
                      <td>{c.message.substring(0, 50)}...</td>
                      <td>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDeleteContact(c._id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {contacts.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No messages found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Admin;
