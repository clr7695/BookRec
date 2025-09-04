import React from 'react';
import {Container, Card, CardFooter, CardBody, Label, Row, Button} from 'reactstrap';
 
class Page extends React.Component
{
    constructor(props)
    {
        super(props);
        this.state = {
            list: [],
            letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            showModal: false
        };
    }

    showNewItemModal = () => {
        this.setState({showModal: true});
    }

    closeNewItemModal = () => {
        this.setState({showModal: false});
    }

    newItem = (name, price, quantity, button) => {
        this.closeNewItemModal();

        const url = 'http://localhost:5000/item';
        const jData = JSON.stringify({
            name: name,
            price: price
        });

        fetch(url, {
        method: 'POST',
        body: jData,
        headers: { "Content-type": "application/json; charset=UTF-8" },
        })
        .then((response) => {
            if (response.status === 200) {
                var item_id = response.json()[0][0];

                const jData = JSON.stringify({
                    item_id: item_id,
                    button: 1
                  });
              
                  fetch(url, {
                    method: 'PUT',
                    body: jData,
                    headers: { "Content-type": "application/json; charset=UTF-8" },
                  })
                    .then((response) => {
                      if (response.status === 200)
                        return response.json();
                      else
                        return [["status ", response.status]];
                    })
                    .then(() => {
                      this.fetchData();
                    })
                    .catch((error) => {
                      console.log(error);
                      this.fetchData();
                    });
            } else
                return [["status ", response.status]];
        })
        .then(() => {
            this.fetchData();
        })
        .catch((error) => {
            console.log(error);
            this.fetchData();
        });
    }



    buttonSelect=(key)=>
    {
        alert('Selection: ' + key);

        var index = this.state.letters.indexOf(key);
        console.log(index);
        var item = this.state.list[index];
        console.log(item);

        if(item[6] <= 0) {
            alert('You cannot choose an item with a quantity of 0.')
        } else {
            var newQuantity = item[6] - 1;

            const url = 'http://localhost:5000/vend';
            const jData = JSON.stringify({
                "id": item[0],
                "name": item[1],
                "price": item[2],
                "row_number": item[3],
                "position_number": item[4],
                "button_id": item[5],
                "quantity": newQuantity
            });
            console.log(jData);

            fetch(url, {
                method: 'PUT',
                body: jData,
                headers: { "Content-type": "application/json; charset=UTF-8" },
            })
            .then((response) => {
                if (response.status === 200)
                    return response.json();
                else   
                    return [["status ", response.status]];
            })
            .then(() => {
                this.fetchData();
            })
            .catch((error) => {
                console.log(error);
                this.fetchData();
            });
        }
        

    }

    updateData=(data)=>
    {
        this.setState({list: data});
    }

    getColor = (quantity) => {
        if(quantity >= 7) {
            return 'green';
        } else if(quantity >= 4) {
            return 'yellow';
        }
        return 'grey';
    }

    loadFoods = (row) => {
        if ((this.state.list != null) && (this.state.list.length > 0))
            {
            console.log(">>>>>>>>>Printing content")
            this.state.list.forEach(element => {
                console.log("Element:" + element);
            });
            console.log(">>>>>>>>>>Done");           

            if(row === 1) {
                return(
                    this.state.list.slice(0,4).map(item => 
                    <Card key={this.state.letters[item[5] - 1]} id={this.state.letters[item[5] - 1]} value={item} className={this.getColor(item[6])}>
                        <CardBody>
                            <Label>{item[1]}({item[6]})</Label>
                            <br></br>
                            <Label>${item[2].toFixed(2)}</Label>
                        </CardBody>
                        <CardFooter>
                            <Label>{this.state.letters[item[5] - 1]}</Label>
                        </CardFooter>
                    </Card>
                )
            )
            } else {
                return(
                    this.state.list.slice(4,8).map(item => 
                    <Card key={this.state.letters[item[5] - 1]} id={this.state.letters[item[5] - 1]} value={item} className={this.getColor(item[6])}>
                        <CardBody>
                            <Label>{item[1]}({item[6]})</Label>
                            <br></br>
                            <Label>${item[2].toFixed(2)}</Label>
                        </CardBody>
                        <CardFooter>
                            <Label>{this.state.letters[item[5] - 1]}</Label>
                        </CardFooter>
                        
                        
                    </Card>
                )
            )
            }
            
                
                        
            }
            else
            {
                // console.log("Empty content");
                return (<div>No content</div>)
            }
        }

    //This method makes the API call to retrieve the data from the server using RESTful API
    fetchData = () => {
        //With Flask CORS enabled, we can directly call the server on port 5000
        fetch('http://localhost:5000/vend')
         .then( 
             (response) => 
             {
                return response.json() ;
             }
             )//The promise response is returned, then we extract the json data
         .then (jsonOutput => //jsonOutput now has result of the data extraction
                  {
                     this.updateData(jsonOutput)
                    }
              )
         .catch((error => console.log("**Fetch exception:" + error)))
      }

    //When the component is loaded, this will call the fetchData method to retrieve the data
    componentDidMount(){
        this.fetchData();
    } 
    render()
    {
        console.log(this.state.list);
        if (this.state.list.length > 0)
        {
        return(
        <div>
        <h3 className='flex-container centered'>Mini Vend</h3>
        <Container className='mt-1 flex-container centered' >
            <div className='border'>
                <Row styles={{width:'100%'}}>
                    {this.loadFoods(1)}
                </Row>
                <Row styles={{width:'100%'}}>
                    {this.loadFoods(2)}
                </Row>
            </div>
            
        </Container>
        <Keys callback={this.buttonSelect}></Keys>
        <Button className='m-1' key='add_item' onClick={this.showNewItemModal}>Add Item</Button>       
        <QModalNew callback={this.newItem}  cancel={this.closeNewItemModal} showHide ={this.state.showModal}></QModalNew> 
        </div>
        )
        }
        else
        return(
        <div>
            <Container className='centered'>
                <h2>No data available</h2>
                <img src='./img/ded.png' alt='dead emoji'></img>
                <h3>Make sure the server is up and running</h3>
            </Container>
            <Keys callback={this.buttonSelect}></Keys>
        </div>
        )
    }
}

export default Page;