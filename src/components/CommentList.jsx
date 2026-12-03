import { ListGroup } from 'react-bootstrap'

/* elenco delle recensioni ricevute da bookmodal */
const CommentList = (props) => {
  if (props.commenti.length === 0) {
    return <p className='text-muted'>Nessuna recensione per questo libro</p> // libro senza commenti
  }

  return (
    <ListGroup className='mb-4'>
      {props.commenti.map((commento) => (
        <ListGroup.Item key={commento._id}>
          <div className='d-flex justify-content-between'>
            <span>{commento.comment}</span>
            <strong>Voto: {commento.rate}/5</strong>
          </div>
          <small className='text-muted'>{commento.author}</small>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList